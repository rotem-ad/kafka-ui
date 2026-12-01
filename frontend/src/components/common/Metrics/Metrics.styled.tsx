import styled, { css } from 'styled-components';

export const Wrapper = styled.div`
  padding: 16px ${({ theme }) => theme.layout.gutter} 20px;
  background: ${({ theme }) => theme.metrics.backgroundColor};
  display: flex;
  gap: 16px;
  flex-wrap: wrap;

  & > * {
    flex: 1 1 0;
    min-width: min-content;
  }
`;

export const IndicatorWrapper = styled.div`
  background-color: ${({ theme }) => theme.metrics.wrapper};
  min-height: 64px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
  gap: 2px;
  padding: 10px 16px;
  color: ${({ theme }) => theme.default.color.normal};
  font-size: 16px;
  font-weight: 500;
  line-height: 24px;
  font-variant-numeric: tabular-nums;

  /* hairlines on the left and top; the wrapper clips them on the outer edge */
  box-shadow:
    -1px 0 0 0 ${({ theme }) => theme.layout.stuffBorderColor},
    0 -1px 0 0 ${({ theme }) => theme.layout.stuffBorderColor};
`;

export const IndicatorTitle = styled.div`
  font-weight: 500;
  font-size: 12px;
  line-height: 16px;
  color: ${({ theme }) => theme.metrics.indicator.titleColor};
  display: flex;
  align-items: center;
  gap: 6px;
`;

export const IndicatorsWrapper = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(118px, 1fr));
  width: 100%;
  border: 1px solid ${({ theme }) => theme.layout.stuffBorderColor};
  border-radius: ${({ theme }) => theme.radius.card};
  overflow: hidden;
`;

export const SectionTitle = styled.h5`
  font-weight: 600;
  margin: 0 0 8px;
  font-size: 13px;
  color: ${({ theme }) => theme.metrics.sectionTitle};
`;

export const LightText = styled.span`
  color: ${({ theme }) => theme.metrics.indicator.lightTextColor};
  font-size: 13px;
  font-weight: 400;
`;

export const RedText = styled.span`
  color: ${({ theme }) => theme.metrics.indicator.warningTextColor};
`;

export const CircularAlertWrapper = styled.svg.attrs({
  role: 'svg',
  viewBox: '0 0 4 4',
  xmlns: 'http://www.w3.org/2000/svg',
})`
  grid-area: status;
  fill: none;
  width: 6px;
  height: 6px;
`;

export const CircularAlert = styled.circle.attrs({
  role: 'circle',
  cx: 2,
  cy: 2,
  r: 2,
})<{
  $type: 'error' | 'success' | 'warning' | 'info';
}>(
  ({ theme, $type }) => css`
    fill: ${theme.circularAlert.color[$type]};
  `
);
