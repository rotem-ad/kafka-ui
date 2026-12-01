import styled from 'styled-components';
import { ClusterColorKey } from 'theme/theme';

export const List = styled.ul.attrs({ role: 'menu' })`
  display: flex;
  flex-direction: column;
  gap: 1px;
`;

export const ClusterList = styled.ul.attrs<{ $colorKey: ClusterColorKey }>({
  role: 'menu',
})`
  display: flex;
  flex-direction: column;
  gap: 1px;
  border-radius: ${({ theme }) => theme.radius.card};
  margin-top: 14px;
  background-color: ${({ theme, $colorKey }) =>
    theme.clusterMenu.backgroundColor[$colorKey]};
`;
