import styled, { css } from 'styled-components';
import * as SEditorViewer from 'components/common/EditorViewer/EditorViewer.styled';
import { Link } from 'react-router-dom';

export const Wrapper = styled.tr`
  background-color: ${({ theme }) => theme.selection.backgroundColor};
  & > td {
    padding: 0 ${({ theme }) => theme.layout.gutter} 16px;
  }
`;

export const Section = styled.div`
  display: flex;
  align-items: stretch;
  background-color: ${({ theme }) => theme.topicMetaData.backgroundColor};
  border: 1px solid ${({ theme }) => theme.selection.borderColor};
  border-radius: ${({ theme }) => theme.radius.card};
  overflow: hidden;
  cursor: auto;
`;

export const ContentBox = styled.div`
  flex-grow: 3;
  min-width: 0;
  display: flex;
  flex-direction: column;
  ${SEditorViewer.Wrapper} {
    flex-grow: 1;
  }
`;

const monoText = css`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 12.5px;
`;

export const DataCell = styled.td<{
  $mono?: boolean;
  $muted?: boolean;
  $narrow?: boolean;
}>`
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  max-width: ${({ $narrow }) => ($narrow ? '240px' : '350px')};
  min-width: ${({ $narrow }) => ($narrow ? '120px' : '350px')};
  ${({ $mono }) => $mono && monoText}
  ${({ $muted, theme }) =>
    $muted &&
    css`
      color: ${theme.topicMetaData.color.label} !important;
    `}
`;

export const MonoCell = styled.td`
  ${monoText}
`;

export const Partition = styled.span`
  display: inline-flex;
  align-items: center;
  height: 20px;
  min-width: 24px;
  justify-content: center;
  padding: 0 6px;
  border-radius: 5px;
  background-color: ${({ theme }) => theme.tag.backgroundColor.gray};
  color: ${({ theme }) => theme.tag.text.gray};
  font-size: 11.5px;
  font-weight: 500;
`;

export const Tombstone = styled.span`
  display: inline-flex;
  align-items: center;
  height: 20px;
  padding: 0 7px;
  border-radius: 5px;
  background-color: ${({ theme }) => theme.tag.backgroundColor.yellow};
  color: ${({ theme }) => theme.tag.text.yellow};
  font-family: ${({ theme }) => theme.fonts.sans};
  font-size: 11.5px;
  font-weight: 500;
`;

export const ClickableRow = styled.tr<{ $open?: boolean }>`
  cursor: pointer;
  & > td {
    white-space: nowrap;
  }
  ${({ $open, theme }) =>
    $open &&
    css`
      &,
      &:hover {
        background-color: ${theme.selection.backgroundColor} !important;
      }
    `}
`;

export const MetadataWrapper = styled.div`
  border-left: 1px solid ${({ theme }) => theme.layout.stuffBorderColor};
  padding: 12px 16px;
  flex: 0 0 340px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  font-size: 12px;
`;

export const Metadata = styled.span`
  display: flex;
  gap: 8px;
`;

export const MetadataLabel = styled.p`
  color: ${({ theme }) => theme.topicMetaData.color.label};
  font-size: 12px;
  line-height: 18px;
  flex: 0 0 92px;
`;

export const MetadataValue = styled.div`
  color: ${({ theme }) => theme.topicMetaData.color.value};
  font-size: 12px;
  line-height: 18px;
  font-variant-numeric: tabular-nums;
`;

export const MetadataMeta = styled.p`
  color: ${({ theme }) => theme.topicMetaData.color.meta};
  font-size: 11.5px;
  line-height: 16px;
`;

export const Tab = styled.button<{ $active?: boolean }>(
  ({ theme, $active }) => css`
    background: none;
    border: none;
    border-bottom: 2px solid
      ${$active ? theme.primaryTab.borderColor.active : 'transparent'};
    margin-bottom: -1px;
    color: ${theme.primaryTab.color[$active ? 'active' : 'normal']};
    font-size: 13px;
    font-weight: 500;
    height: 36px;
    padding: 0;
    cursor: pointer;
    &:hover {
      color: ${theme.primaryTab.color.hover};
    }
    &:focus-visible {
      outline: 2px solid ${theme.input.borderColor.focus};
      outline-offset: 2px;
    }
  `
);

export const SchemaLink = styled(Link)`
  cursor: pointer;
  color: ${({ theme }) => theme.link.color};

  &:hover {
    color: ${({ theme }) => theme.link.hoverColor};
  }
`;

export const Tabs = styled.nav`
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 0 8px 0 16px;
  border-bottom: 1px solid ${({ theme }) => theme.layout.stuffBorderColor};

  & > button:last-child {
    margin-left: auto;
  }
`;
