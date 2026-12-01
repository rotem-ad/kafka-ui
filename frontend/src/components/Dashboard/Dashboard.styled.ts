import styled from 'styled-components';

export const Toolbar = styled.div`
  padding: 0 ${({ theme }) => theme.layout.gutter} 12px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: ${({ theme }) => theme.default.color.normal};
`;
