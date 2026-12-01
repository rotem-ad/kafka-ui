import styled from 'styled-components';

interface Props {
  isFullwidth?: boolean;
}

export const Table = styled.table<Props>`
  width: ${(props) => (props.isFullwidth ? '100%' : 'auto')};

  font-variant-numeric: tabular-nums;

  & td {
    border-bottom: 1px ${({ theme }) => theme.table.td.borderTop} solid;
    font-size: 13px;
    font-weight: 400;
    line-height: 20px;
    height: 36px;
    padding: 6px 12px;
    color: ${({ theme }) => theme.table.td.color.normal};
    vertical-align: middle;
    max-width: 350px;
    word-wrap: break-word;
    &.break-spaces {
      white-space: break-spaces;
    }
    &:first-child {
      padding-left: ${({ theme }) => theme.layout.gutter};
    }
  }

  & tbody > tr {
    &:hover {
      background-color: ${({ theme }) => theme.table.tr.backgroundColor.hover};
    }
  }
`;
