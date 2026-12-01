import styled, { css } from 'styled-components';

export const ExpaderButton = styled.svg<{
  $disabled: boolean;
  getIsExpanded: boolean;
}>(
  ({ theme: { table }, $disabled, getIsExpanded }) => css`
    display: block;
    & > path {
      stroke: ${table.expander[
        ($disabled && 'disabled') || (getIsExpanded && 'active') || 'normal'
      ]};
    }
    &:hover > path {
      stroke: ${table.expander[$disabled ? 'disabled' : 'hover']};
    }
    &:active > path {
      stroke: ${table.expander[$disabled ? 'disabled' : 'active']};
    }
  `
);

interface ThProps {
  sortable?: boolean;
  sortOrder?: 'desc' | 'asc' | false;
  expander?: boolean;
}

const sortableMixin = (normalColor: string, hoverColor: string) => `
  cursor: pointer;
  padding-left: 14px;
  position: relative;

  &::before,
  &::after {
    border: 3px solid transparent;
    content: '';
    display: block;
    height: 0;
    left: 0px;
    top: 50%;
    position: absolute;
  }
  &::before {
    border-bottom-color: ${normalColor};
    margin-top: -7px;
  }
  &::after {
    border-top-color: ${normalColor};
    margin-top: 1px;
  }
  &:hover {
    color: ${hoverColor};
  }
`;

const ASCMixin = (color: string) => `
  color: ${color};
  &:before {
    border-bottom-color: ${color};
  }
  &:after {
    border-top-color: transparent;
  }
`;
const DESCMixin = (color: string) => `
  color: ${color};
  &:before {
    border-bottom-color: transparent;
  }
  &:after {
    border-top-color: ${color};
  }
`;

export const TableHeaderContent = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

export const ColumnResizer = styled.div<{ $isResizing?: boolean }>`
  ${({
    $isResizing,
    theme: {
      table: { resizer },
    },
  }) => {
    return css`
      opacity: ${$isResizing ? 1 : 0};
      position: absolute;
      top: 4px;
      right: 0;
      height: calc(100% - 8px);
      width: 4px;
      border-radius: 2px;
      background-color: ${resizer.background.normal};

      cursor: col-resize;
      user-select: none;
      touch-action: none;
      &:hover {
        background-color: ${resizer.background.hover};
      }
    `;
  }};
`;

export const Th = styled.th<ThProps>(
  ({
    theme: {
      table: { th },
      layout,
    },
    sortable,
    sortOrder,
    expander,
  }) => `
  height: 32px;
  padding: 0 12px;
  border-top: 1px solid ${th.borderColor};
  border-bottom: 1px solid ${th.borderColor};
  vertical-align: middle;
  text-align: left;
  font-size: 12px;
  font-style: normal;
  font-weight: 500;
  line-height: 16px;
  letter-spacing: 0em;
  text-align: left;
  background: ${th.backgroundColor.normal};
  width: ${expander ? '5px' : 'auto'};
  white-space: nowrap;
  position: relative;
  user-select: none;

  & > ${TableHeaderContent} {
    cursor: default;
    color: ${th.color.normal};
    ${sortable ? sortableMixin(th.color.sortable, th.color.hover) : ''}
    ${sortable && sortOrder === 'asc' && ASCMixin(th.color.active)}
    ${sortable && sortOrder === 'desc' && DESCMixin(th.color.active)}
  }

  &:first-child {
    padding-left: ${layout.gutter};
  }

  &:hover > ${ColumnResizer} {
    opacity: 1;
  }
`
);

interface RowProps {
  clickable?: boolean;
  expanded?: boolean;
}

export const Row = styled.tr<RowProps>(
  ({ theme: { table }, expanded, clickable }) => css`
    cursor: ${clickable ? 'pointer' : 'default'};
    background-color: ${expanded
      ? table.tr.backgroundColor.expanded
      : table.tr.backgroundColor.normal};
    & .show-on-hover {
      visibility: hidden;
    }
    &:hover {
      background-color: ${expanded
        ? table.tr.backgroundColor.expanded
        : table.tr.backgroundColor.hover};

      & .show-on-hover {
        visibility: visible;
      }
    }
  `
);

export const ExpandedRowInfo = styled.div`
  background-color: ${({ theme }) => theme.table.tr.backgroundColor.normal};
  border: 1px solid ${({ theme }) => theme.selection.borderColor};
  padding: 16px;
  border-radius: ${({ theme }) => theme.radius.card};
  margin: 4px 0 12px;
`;

export const Nowrap = styled.div`
  white-space: nowrap;
`;

export const TableActionsBar = styled.div`
  padding: 0 ${({ theme }) => theme.layout.gutter};
  background-color: ${({ theme }) => theme.table.actionBar.backgroundColor};
  margin: 0 0 12px;
  display: flex;
  gap: 8px;
`;

export const Table = styled.table(
  ({ theme: { table, layout } }) => `
  width: 100%;
  font-variant-numeric: tabular-nums;

  td {
    border-bottom: 1px ${table.td.borderTop} solid;
    font-size: 13px;
    font-weight: 400;
    line-height: 20px;
    height: 36px;
    padding: 6px 12px;
    color: ${table.td.color.normal};
    vertical-align: middle;
    word-wrap: break-word;
    white-space: pre;

    &:first-child {
      padding-left: ${layout.gutter};
    }

    & a {
      color: ${table.td.color.normal};
      font-weight: 500;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      display: block;

      &:hover {
        color: ${table.link.color.hover};
      }

      &:active {
        color: ${table.link.color.active};
      }
      &:button {
      color: ${table.link.color.active};
      }

    }
  }
`
);

export const EmptyTableMessageCell = styled.td`
  padding: 32px 16px;
  text-align: center;
  color: ${({ theme }) => theme.table.th.color.normal};
`;

export const Pagination = styled.div`
  display: flex;
  justify-content: space-between;
  padding: 12px ${({ theme }) => theme.layout.gutter};
  line-height: 30px;
`;

export const Pages = styled.div`
  display: flex;
  justify-content: left;
  white-space: nowrap;
  flex-wrap: nowrap;
  gap: 8px;
`;

export const GoToPage = styled.label`
  display: flex;
  flex-wrap: nowrap;
  gap: 8px;
  margin-left: 8px;
  color: ${({ theme }) => theme.table.pagination.info};
`;

export const PageInfo = styled.div`
  display: flex;
  justify-content: right;
  gap: 8px;
  font-size: 13px;
  flex-wrap: nowrap;
  white-space: nowrap;
  margin-left: 16px;
  color: ${({ theme }) => theme.table.pagination.info};
`;

export const Ellipsis = styled.div`
  max-width: 300px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  display: block;
`;

export const TableWrapper = styled.div<{ $disabled: boolean }>(
  ({ $disabled }) => css`
    overflow: clip;
    overflow-x: auto;
    overflow-y: visible;
    ${$disabled &&
    css`
      pointer-events: none;
      opacity: 0.5;
    `}
  `
);
