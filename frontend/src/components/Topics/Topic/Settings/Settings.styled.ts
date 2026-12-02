import styled, { css } from 'styled-components';

export const Value = styled.span<{ $hasCustomValue?: boolean }>(
  ({ $hasCustomValue }) => css`
    font-weight: ${$hasCustomValue ? 500 : 400};
  `
);

export const DefaultValue = styled.span(
  ({ theme }) => css`
    color: ${theme.configList.color};
    font-weight: 400;
  `
);

export const ValueWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
`;

export const FormattedValue = styled.span(
  ({ theme }) => css`
    color: ${theme.configList.color};
    font-size: 12px;
  `
);

export const Doc = styled.span(
  ({ theme }) => css`
    max-width: 520px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    color: ${theme.configList.color};
    font-size: 12px;
  `
);

// Same spacing as the search row on the Consumers tab.
export const Controls = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 10px;

  & > div:first-child {
    width: 21%;
    min-width: 240px;
  }

  & > label {
    display: flex;
    align-items: center;
    gap: 8px;
    white-space: nowrap;
  }
`;
