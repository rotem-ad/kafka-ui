import React, { type FC } from 'react';
import { useLocation } from 'react-router-dom';
import { useClusters } from 'lib/hooks/api/clusters';
import useCurrentClusterName from 'lib/hooks/useCurrentClusterName';

import * as S from './Nav.styled';
import MenuItem from './Menu/MenuItem';
import ClusterMenu from './ClusterMenu/ClusterMenu';
import { DashboardIcon } from './Menu/MenuIcons';

const Nav: FC = () => {
  const clusters = useClusters();
  const clusterName = useCurrentClusterName();
  const { pathname } = useLocation();

  return (
    <aside aria-label="Sidebar Menu">
      <S.List>
        <MenuItem
          to="/"
          title="Dashboard"
          icon={<DashboardIcon />}
          isActive={pathname === '/' || pathname === '/ui'}
        />
      </S.List>
      {clusters.isSuccess &&
        clusters.data.map((cluster) => (
          <ClusterMenu
            key={cluster.name}
            name={cluster.name}
            status={cluster.status}
            features={cluster.features}
            readOnly={cluster.readOnly}
            opened={clusters.data.length === 1 || cluster.name === clusterName}
          />
        ))}
    </aside>
  );
};

export default Nav;
