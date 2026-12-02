import styled from 'styled-components';
import { NavLink } from 'react-router-dom';

export const Breadcrumbs = styled.div`
  display: flex;
  align-items: baseline;
`;

export const BackLink = styled(NavLink)`
  color: ${({ theme }) => theme.pageHeading.backLink.color.normal};
  position: relative;

  font-size: 13px;
  font-weight: 500;

  &:hover {
    color: ${({ theme }) => theme.pageHeading.backLink.color.hover};
  }

  &::after {
    content: '/';
    position: absolute;
    right: -14px;
    color: ${({ theme }) => theme.pageHeading.dividerColor};
    font-weight: 400;
  }
`;

export const Wrapper = styled.div`
  padding: 20px ${({ theme }) => theme.layout.gutter} 16px;
`;

export const Content = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;

  min-height: 30px;

  & > div {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  & > ${Breadcrumbs} {
    gap: 22px;
  }
`;

export const Title = styled.div`
  color: ${({ theme }) => theme.pageHeading.title.color};
  font-size: 12px;
  font-weight: 500;
  line-height: 16px;
  margin-bottom: 4px;
`;

export const HeadingRow = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;

  & > h1 {
    margin-right: 4px;
  }
`;

export const MetaChip = styled.span`
  display: inline-flex;
  align-items: center;
  height: 22px;
  padding: 0 8px;
  border-radius: ${({ theme }) => theme.radius.chip};
  background-color: ${({ theme }) => theme.tag.backgroundColor.gray};
  color: ${({ theme }) => theme.tag.text.gray};
  font-size: 12px;
  font-weight: 500;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
`;

export const TopBarCrumbs = styled.nav`
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  font-size: 13px;
  color: ${({ theme }) => theme.pageHeading.title.color};
  white-space: nowrap;

  & > * + *::before {
    content: '/';
    margin-right: 6px;
    color: ${({ theme }) => theme.pageHeading.dividerColor};
  }
`;

export const CrumbLink = styled(NavLink)`
  color: inherit;

  &:hover {
    color: ${({ theme }) => theme.pageHeading.backLink.color.hover};
  }
`;

export const CrumbCurrent = styled.span`
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  color: ${({ theme }) => theme.pageHeading.current};
  font-weight: 500;
`;
