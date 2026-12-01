import { CellContext } from '@tanstack/react-table';
import React from 'react';

import * as S from './Table.styled';

function ExpanderCell<T, V = unknown>({ row }: CellContext<T, V>) {
  return (
    <S.ExpaderButton
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="button"
      aria-label="Expand row"
      $disabled={!row.getCanExpand()}
      getIsExpanded={row.getIsExpanded()}
    >
      <path
        d={row.getIsExpanded() ? 'M4 6l4 4 4-4' : 'M6 4l4 4-4 4'}
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </S.ExpaderButton>
  );
}

export default ExpanderCell;
