import styled from 'styled-components';
import { Button } from 'components/common/Button/Button';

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
`;

export const MetadataMeta = styled.p`
  color: ${({ theme }) => theme.topicMetaData.color.meta};
  font-size: 11.5px;
  line-height: 16px;
`;

export const SchemaButton = styled(Button)`
  background-color: transparent;
  gap: 4px;
  padding: 0;
  &:hover {
    background-color: transparent;
  }
`;
