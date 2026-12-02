import React from 'react';
import Table from 'components/common/NewTable';
import { RouteParamsClusterTopic } from 'lib/paths';
import useAppParams from 'lib/hooks/useAppParams';
import { useTopicConfig } from 'lib/hooks/api/topics';
import { CellContext, ColumnDef } from '@tanstack/react-table';
import { ConfigSource, TopicConfig } from 'generated-sources';
import { getConfigUnit } from 'components/Brokers/Broker/Configs/lib/utils';
import { CONFIG_SOURCE_NAME_MAP } from 'components/Brokers/Broker/Configs/lib/constants';
import ConfigSourceHeader from 'components/Brokers/Broker/Configs/TableComponents/ConfigSourceHeader/ConfigSourceHeader';
import Search from 'components/common/Search/Search';
import Switch from 'components/common/Switch/Switch';
import { textMatcher } from 'lib/textMatcher';
import { formatDuration } from 'components/common/DurationFormatted/utils';
import { formatBytes } from 'components/common/BytesFormatted/utils';

import * as S from './Settings.styled';

const getFormattedValue = (
  value: string,
  unit: 'ms' | 'bytes' | undefined
): string | null => {
  if (!unit) return null;

  const numValue = parseInt(value, 10);
  if (Number.isNaN(numValue)) return null;

  if (unit === 'ms') {
    // Don't show formatted for negative values (they mean unbounded)
    if (numValue < 0) return null;
    return formatDuration(numValue);
  }

  if (unit === 'bytes') {
    if (numValue <= 0) return null;
    return formatBytes(numValue);
  }

  return null;
};

const KeyCell: React.FC<CellContext<TopicConfig, unknown>> = ({
  row,
  renderValue,
}) => {
  const { defaultValue, value } = row.original;
  const hasCustomValue = !!defaultValue && value !== defaultValue;
  // Kafka docs carry HTML tags (<i>, <code>); show plain text.
  const doc = row.original.doc?.replace(/<[^>]*>/g, '');

  return (
    <S.ValueWrapper>
      <S.Value $hasCustomValue={hasCustomValue}>
        {renderValue<string>()}
      </S.Value>
      {doc && <S.Doc title={doc}>{doc}</S.Doc>}
    </S.ValueWrapper>
  );
};

const SourceCell: React.FC<CellContext<TopicConfig, unknown>> = ({ row }) => {
  const { source } = row.original;
  return (
    <S.DefaultValue>{source && CONFIG_SOURCE_NAME_MAP[source]}</S.DefaultValue>
  );
};

const isChanged = ({ source }: TopicConfig) =>
  !!source && source !== ConfigSource.DEFAULT_CONFIG;

const ValueCell: React.FC<CellContext<TopicConfig, unknown>> = ({ row }) => {
  const { name, value, defaultValue, isSensitive } = row.original;
  const hasCustomValue = !!defaultValue && value !== defaultValue;

  if (isSensitive) {
    return (
      <S.Value $hasCustomValue={hasCustomValue} title="Sensitive Value">
        **********
      </S.Value>
    );
  }

  const unit = getConfigUnit(name);
  const formattedValue = getFormattedValue(value ?? '', unit);

  return (
    <S.ValueWrapper>
      <S.Value $hasCustomValue={hasCustomValue}>{value}</S.Value>
      {formattedValue && <S.FormattedValue>{formattedValue}</S.FormattedValue>}
    </S.ValueWrapper>
  );
};

const DefaultValueCell: React.FC<CellContext<TopicConfig, unknown>> = ({
  row,
}) => {
  const { name, value, defaultValue, isSensitive } = row.original;
  const hasCustomValue = !!defaultValue && value !== defaultValue;

  if (!hasCustomValue) {
    return <S.DefaultValue />;
  }

  if (isSensitive) {
    return <S.DefaultValue title="Sensitive Value">**********</S.DefaultValue>;
  }

  const unit = getConfigUnit(name);
  const formattedValue = getFormattedValue(defaultValue ?? '', unit);

  return (
    <S.ValueWrapper>
      <S.DefaultValue>{defaultValue}</S.DefaultValue>
      {formattedValue && <S.FormattedValue>{formattedValue}</S.FormattedValue>}
    </S.ValueWrapper>
  );
};

const Settings: React.FC = () => {
  const props = useAppParams<RouteParamsClusterTopic>();
  const { data = [] } = useTopicConfig(props);
  const [search, setSearch] = React.useState('');
  const [changedOnly, setChangedOnly] = React.useState(false);

  const changedCount = React.useMemo(
    () => data.filter(isChanged).length,
    [data]
  );
  const rows = React.useMemo(() => {
    const match = textMatcher(search);
    return data.filter(
      (config) =>
        (!changedOnly || isChanged(config)) &&
        (match(config.name) || (!config.isSensitive && match(config.value)))
    );
  }, [data, search, changedOnly]);

  const columns = React.useMemo<ColumnDef<TopicConfig>[]>(
    () => [
      {
        header: 'Key',
        accessorKey: 'name',
        cell: KeyCell,
      },
      {
        header: 'Value',
        accessorKey: 'value',
        cell: ValueCell,
      },
      {
        header: 'Default Value',
        accessorKey: 'defaultValue',
        cell: DefaultValueCell,
      },
      {
        header: ConfigSourceHeader,
        accessorKey: 'source',
        cell: SourceCell,
      },
    ],
    []
  );

  return (
    <>
      <S.Controls>
        <Search
          placeholder="Search by Key or Value (regex)"
          value={search}
          onChange={setSearch}
        />
        <label>
          <Switch
            name="ChangedOnly"
            checked={changedOnly}
            onChange={() => setChangedOnly((v) => !v)}
          />
          Changed only ({changedCount})
        </label>
      </S.Controls>
      <Table columns={columns} data={rows} emptyMessage="No settings match" />
    </>
  );
};

export default Settings;
