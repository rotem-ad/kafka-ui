import React, { PropsWithChildren, ReactNode } from 'react';
import Heading from 'components/common/heading/Heading.styled';
import { buildPageTitle } from 'lib/pageTitles';
import useDataSaver from 'lib/hooks/useDataSaver';
import { Button } from 'components/common/Button/Button';
import ClipboardIcon from 'components/common/Icons/ClipboardIcon';

import * as S from './PageHeading.styled';

interface PageHeadingProps {
  text: string;
  backTo?: string;
  backText?: string;
  title?: string;
  documentTitle?: string;
  meta?: ReactNode[];
  // Shows a button that copies the heading text, e.g. a topic name.
  copyable?: boolean;
}

const PageHeading: React.FC<PropsWithChildren<PageHeadingProps>> = ({
  text,
  backTo,
  backText,
  children,
  title,
  documentTitle,
  meta,
  copyable,
}) => {
  const { copyToClipboard } = useDataSaver('page-heading', text);
  const isBackButtonVisible = backTo && backText;
  React.useEffect(() => {
    document.title = documentTitle || buildPageTitle(text, title);
  }, [documentTitle, text, title]);

  return (
    <S.Wrapper>
      {title ? <S.Title>{title}</S.Title> : null}
      <S.Content>
        <S.Breadcrumbs>
          {isBackButtonVisible && (
            <S.BackLink to={backTo}>{backText}</S.BackLink>
          )}
          <S.HeadingRow>
            <Heading>{text}</Heading>
            {copyable && (
              <Button
                buttonType="text"
                buttonSize="S"
                onClick={copyToClipboard}
                aria-label={`Copy ${text}`}
                title="Copy name"
              >
                <ClipboardIcon />
              </Button>
            )}
            {meta?.map((item, i) =>
              // eslint-disable-next-line react/no-array-index-key
              item ? <S.MetaChip key={i}>{item}</S.MetaChip> : null
            )}
          </S.HeadingRow>
        </S.Breadcrumbs>
        <div>{children}</div>
      </S.Content>
    </S.Wrapper>
  );
};

export default PageHeading;
