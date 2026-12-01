import Heading from 'components/common/heading/Heading.styled';
import React, { PropsWithChildren } from 'react';
import styled from 'styled-components';

export const Wrapper = styled.div`
  width: auto;
  margin: 4px ${({ theme }) => theme.layout.gutter} 16px;
  border: 1px solid ${({ theme }) => theme.layout.stuffBorderColor};
  border-radius: ${({ theme }) => theme.radius.card};
  overflow: hidden;
  display: flex;
  justify-content: center;
  align-items: stretch;
  max-height: 700px;

  & > * {
    background-color: ${({ theme }) => theme.default.backgroundColor};
    padding: 16px;
    overflow-y: auto;
  }

  & > div:first-child {
    flex-grow: 2;
  }

  & > div:last-child {
    flex-grow: 1;
    border-left: 1px solid ${({ theme }) => theme.layout.stuffBorderColor};

    & > div {
      display: flex;
      gap: 16px;
      padding-bottom: 16px;
    }

    p {
      color: ${({ theme }) => theme.schema.backgroundColor.p};
    }
  }
`;

const Heading4 = (props: PropsWithChildren) => <Heading level={4} {...props} />;

export const MetaDataLabel = styled(Heading4)`
  color: ${({ theme }) => theme.lastestVersionItem.metaDataLabel.color};
  width: 110px;
`;
