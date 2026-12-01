import styled from 'styled-components';
import { Button } from 'components/common/Button/Button';

export const DiffWrapper = styled.div`
  align-items: stretch;
  display: block;
  flex-basis: 0;
  flex-grow: 1;
  flex-shrink: 1;
  min-height: min-content;
  padding-top: 1.5rem !important;

  .ace_content {
    background-color: ${({ theme }) => theme.default.backgroundColor};
    color: ${({ theme }) => theme.default.color.normal};
  }
  .ace_editor {
    font-family: ${({ theme }) => theme.fonts.mono};
    border: 1px solid ${({ theme }) => theme.layout.stuffBorderColor};
    border-radius: ${({ theme }) => theme.radius.card};
  }
  .ace_gutter,
  .ace_gutter-layer,
  .ace_gutter-cell {
    background-color: ${({ theme }) => theme.default.backgroundColor};
    color: ${({ theme }) => theme.metrics.indicator.lightTextColor};
  }
  .ace_gutter {
    border-right: 1px solid ${({ theme }) => theme.layout.stuffBorderColor};
  }
  .ace_cursor {
    color: ${({ theme }) => theme.ksqlDb.query.editor.cursor};
  }

  .ace_print-margin {
    display: none;
  }
  .ace_variable {
    color: ${({ theme }) => theme.json.key};
  }
  .ace_string {
    color: ${({ theme }) => theme.json.string};
  }
  .ace_constant.ace_numeric,
  .ace_constant.ace_language {
    color: ${({ theme }) => theme.json.number};
  }
  .codeMarker {
    background-color: ${({ theme }) => theme.ksqlDb.query.editor.codeMarker};
    position: absolute;
    z-index: 2000;
  }
`;

export const Section = styled.div`
  animation: fadein 0.5s;
`;

export const DiffBox = styled.div`
  flex-direction: column;
  margin-left: -0.75rem;
  margin-right: -0.75rem;
  margin-top: -0.75rem;
  box-shadow: none;
  padding: 1.25rem;
  &:last-child {
    margin-bottom: -0.75rem;
  }
`;

export const DiffTilesWrapper = styled.div`
  align-items: stretch;
  display: block;
  flex-basis: 0;
  flex-grow: 1;
  flex-shrink: 1;
  min-height: min-content;
  &:not(.is-child) {
    display: flex;
  }
`;

export const DiffTile = styled.div`
  flex: none;
  width: 50%;
`;

export const DiffVersionsSelect = styled.div`
  width: 0.625em;
`;
export const BackButton = styled(Button)`
  margin: 10px 9px;
`;
