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
