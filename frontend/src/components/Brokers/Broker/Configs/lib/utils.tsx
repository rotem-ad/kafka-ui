import React from 'react';
import { type BrokerConfig, ConfigSource } from 'generated-sources';
import { createColumnHelper } from '@tanstack/react-table';
import * as BrokerConfigTableComponents from 'components/Brokers/Broker/Configs/TableComponents/index';
import BytesFormatted from 'components/common/BytesFormatted/BytesFormatted';
import { textMatcher } from 'lib/textMatcher';

import type {
  BrokerConfigsTableRow,
  ConfigUnit,
  UpdateBrokerConfigCallback,
} from './types';
import { CONFIG_SOURCE_NAME_MAP, CONFIG_SOURCE_PRIORITY } from './constants';

const filterConfigsBySearchQuery = (searchQuery: string) => {
  const match = textMatcher(searchQuery);
  return (config: BrokerConfig) => match(config.name) || match(config.value);
};

const getConfigSourcePriority = (source: ConfigSource): number =>
  CONFIG_SOURCE_PRIORITY[source];

const sortBrokersBySource = (a: BrokerConfig, b: BrokerConfig) => {
  const priorityA = getConfigSourcePriority(a.source);
  const priorityB = getConfigSourcePriority(b.source);

  return priorityA - priorityB;
};

export const getConfigTableData = (
  configs: BrokerConfig[],
  searchQuery: string
) =>
  configs
    .filter(filterConfigsBySearchQuery(searchQuery))
    .sort(sortBrokersBySource);

export const getBrokerConfigsTableColumns = (
  onUpdateInputCell: UpdateBrokerConfigCallback
) => {
  const columnHelper = createColumnHelper<BrokerConfigsTableRow>();

  return [
    columnHelper.accessor('name', { header: 'Key' }),
    columnHelper.accessor('value', {
      header: 'Value',
      cell: (props) => (
        <BrokerConfigTableComponents.InputCell
          {...props}
          onUpdate={onUpdateInputCell}
        />
      ),
    }),
    columnHelper.accessor('source', {
      header: BrokerConfigTableComponents.ConfigSourceHeader,
      cell: ({ getValue }) => CONFIG_SOURCE_NAME_MAP[getValue()],
    }),
  ];
};

const unitPatterns = {
  ms: /\.ms$/,
  bytes: /\.bytes$/,
};

export const getConfigUnit = (configName: string): ConfigUnit | undefined => {
  const found = Object.entries(unitPatterns).find(([, pattern]) =>
    pattern.test(configName)
  );

  return found ? (found[0] as ConfigUnit) : undefined;
};

export const getConfigDisplayValue = (
  isSensitive: boolean,
  value: string,
  unit: ConfigUnit | undefined
) => {
  if (isSensitive) {
    return { displayValue: '**********', title: 'Sensitive Value' };
  }

  if (unit === 'bytes') {
    const intValue = parseInt(value, 10);
    return {
      displayValue: intValue > 0 ? <BytesFormatted value={intValue} /> : value,
      title: intValue > 0 ? `Bytes: ${value}` : value.toString(),
    };
  }

  return {
    displayValue: unit ? `${value} ${unit}` : value,
    title: unit ? `${value} ${unit}` : value,
  };
};
