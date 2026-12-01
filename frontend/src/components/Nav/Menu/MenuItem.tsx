import React, { type FC } from 'react';
import { NavLink } from 'react-router-dom';

import * as S from './styled';

export interface MenuItemProps {
  to: string;
  title: string;
  variant?: 'primary' | 'secondary';
  isActive?: boolean;
  icon?: React.ReactNode;
}

const MenuItem: FC<MenuItemProps> = ({
  title,
  to,
  isActive,
  variant = 'secondary',
  icon,
}) => (
  <NavLink to={to} title={title}>
    <S.MenuItem $isActive={isActive} $variant={variant}>
      {icon && <S.Icon>{icon}</S.Icon>}
      <S.Title>{title}</S.Title>
    </S.MenuItem>
  </NavLink>
);

export default MenuItem;
