import styled from 'styled-components';

export const Container = styled.div`
  width: 200px;
  min-height: 64px;
  padding: 10px 16px;
  background: ${({ theme }) => theme.kafkaConectClusters.statistic.background};
  font-variant-numeric: tabular-nums;

  & + & {
    border-left: 1px solid ${({ theme }) => theme.layout.stuffBorderColor};
  }
`;

export const Header = styled.span`
  font-weight: 500;
  font-size: 12px;
  line-height: 16px;
  color: ${({ theme }) => theme.kafkaConectClusters.statistic.header.color};
`;
export const Footer = styled.div`
  display: flex;
  justify-content: space-between;
`;

export const Count = styled.div`
  font-weight: 500;
  font-size: 16px;
  line-height: 24px;
  color: ${({ theme }) => theme.kafkaConectClusters.statistic.count.color};
`;
