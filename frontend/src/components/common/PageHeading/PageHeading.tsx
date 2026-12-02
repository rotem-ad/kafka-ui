import React, { PropsWithChildren, ReactNode, useContext } from 'react';
import { createPortal } from 'react-dom';
import Heading from 'components/common/heading/Heading.styled';
import { buildPageTitle } from 'lib/pageTitles';
import { CrumbSlotContext } from 'components/contexts/CrumbSlotContext';

import * as S from './PageHeading.styled';

interface PageHeadingProps {
  text: string;
  backTo?: string;
  backText?: string;
  title?: string;
  documentTitle?: string;
  meta?: ReactNode[];
}

const PageHeading: React.FC<PropsWithChildren<PageHeadingProps>> = ({
  text,
  backTo,
  backText,
  children,
  title,
  documentTitle,
  meta,
}) => {
  const crumbSlot = useContext(CrumbSlotContext);
  const isBackButtonVisible = backTo && backText;
  React.useEffect(() => {
    document.title = documentTitle || buildPageTitle(text, title);
  }, [documentTitle, text, title]);

  return (
    <S.Wrapper>
      {crumbSlot &&
        createPortal(
          <S.TopBarCrumbs aria-label="Breadcrumb">
            {title && <span>{title}</span>}
            {isBackButtonVisible && (
              <S.CrumbLink to={backTo}>{backText}</S.CrumbLink>
            )}
            <S.CrumbCurrent aria-current="page">{text}</S.CrumbCurrent>
          </S.TopBarCrumbs>,
          crumbSlot
        )}
      {!crumbSlot && title ? <S.Title>{title}</S.Title> : null}
      <S.Content>
        <S.Breadcrumbs>
          {!crumbSlot && isBackButtonVisible && (
            <S.BackLink to={backTo}>{backText}</S.BackLink>
          )}
          <S.HeadingRow>
            <Heading>{text}</Heading>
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
