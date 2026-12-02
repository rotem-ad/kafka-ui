import React, { type FC } from 'react';
import { Cluster, ClusterFeaturesEnum } from 'generated-sources';
import * as S from 'components/Nav/Nav.styled';
import MenuTab from 'components/Nav/Menu/MenuTab';
import MenuItem from 'components/Nav/Menu/MenuItem';
import {
  clusterACLPath,
  clusterBrokersPath,
  clusterConnectsPath,
  clusterConnectorsPath,
  clusterConsumerGroupsPath,
  clusterKsqlDbPath,
  clusterSchemasPath,
  clusterTopicsPath,
  kafkaConnectPath,
} from 'lib/paths';
import { useLocation, useNavigate } from 'react-router-dom';
import { useLocalStorage } from 'lib/hooks/useLocalStorage';
import { ClusterColorKey } from 'theme/theme';
import useScrollIntoView from 'lib/hooks/useScrollIntoView';
import {
  AclIcon,
  BrokersIcon,
  ConnectIcon,
  ConsumersIcon,
  KsqlIcon,
  SchemaIcon,
  TopicsIcon,
} from 'components/Nav/Menu/MenuIcons';

interface ClusterMenuProps {
  name: Cluster['name'];
  status: Cluster['status'];
  features: Cluster['features'];
  readOnly?: Cluster['readOnly'];
  opened?: boolean;
}

const ClusterMenu: FC<ClusterMenuProps> = ({
  name,
  status,
  features,
  readOnly,
  opened = false,
}) => {
  const hasFeatureConfigured = (key: ClusterFeaturesEnum) =>
    features?.includes(key);

  const [isOpen, setIsOpen] = useLocalStorage<boolean>(
    `clusterMenu-${name}-isOpen`,
    opened
  );
  const location = useLocation();
  const navigate = useNavigate();
  const [colorKey, setColorKey] = useLocalStorage<ClusterColorKey>(
    `clusterColor-${name}`,
    'transparent'
  );
  const getIsMenuItemActive = (path: string) => {
    return location.pathname.includes(path);
  };

  const { ref } = useScrollIntoView<HTMLUListElement>(opened);

  const handleClusterNameClick = () => {
    if (!isOpen) {
      setIsOpen(true);
    }
    navigate(clusterBrokersPath(name));
  };

  const handleToggleMenu = () => {
    setIsOpen((prev) => !prev);
  };

  return (
    <S.ClusterList role="menu" $colorKey={colorKey} ref={ref}>
      <MenuTab
        title={name}
        status={status}
        readOnly={readOnly}
        isOpen={isOpen}
        toggleClusterMenu={handleToggleMenu}
        onClusterNameClick={handleClusterNameClick}
        setColorKey={setColorKey}
        isActive={opened}
      />
      {isOpen && (
        <S.List>
          <MenuItem
            isActive={getIsMenuItemActive(clusterBrokersPath(name))}
            to={clusterBrokersPath(name)}
            title="Brokers"
            icon={<BrokersIcon />}
          />
          <MenuItem
            isActive={getIsMenuItemActive(clusterTopicsPath(name))}
            to={clusterTopicsPath(name)}
            title="Topics"
            icon={<TopicsIcon />}
          />
          <MenuItem
            isActive={getIsMenuItemActive(clusterConsumerGroupsPath(name))}
            to={clusterConsumerGroupsPath(name)}
            title="Consumers"
            icon={<ConsumersIcon />}
          />
          {hasFeatureConfigured(ClusterFeaturesEnum.SCHEMA_REGISTRY) && (
            <MenuItem
              isActive={getIsMenuItemActive(clusterSchemasPath(name))}
              to={clusterSchemasPath(name)}
              title="Schema Registry"
              icon={<SchemaIcon />}
            />
          )}
          {hasFeatureConfigured(ClusterFeaturesEnum.KAFKA_CONNECT) && (
            <MenuItem
              isActive={
                getIsMenuItemActive(kafkaConnectPath(name)) ||
                getIsMenuItemActive(clusterConnectorsPath(name)) ||
                getIsMenuItemActive(clusterConnectsPath(name))
              }
              to={kafkaConnectPath(name)}
              title="Kafka Connect"
              icon={<ConnectIcon />}
            />
          )}
          {hasFeatureConfigured(ClusterFeaturesEnum.KSQL_DB) && (
            <MenuItem
              isActive={getIsMenuItemActive(clusterKsqlDbPath(name))}
              to={clusterKsqlDbPath(name)}
              title="KSQL DB"
              icon={<KsqlIcon />}
            />
          )}
          {(hasFeatureConfigured(ClusterFeaturesEnum.KAFKA_ACL_VIEW) ||
            hasFeatureConfigured(ClusterFeaturesEnum.KAFKA_ACL_EDIT)) && (
            <MenuItem
              isActive={getIsMenuItemActive(clusterACLPath(name))}
              to={clusterACLPath(name)}
              title="ACL"
              icon={<AclIcon />}
            />
          )}
        </S.List>
      )}
    </S.ClusterList>
  );
};

export default ClusterMenu;
