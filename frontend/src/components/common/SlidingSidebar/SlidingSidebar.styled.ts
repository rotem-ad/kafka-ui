import styled from 'styled-components';

export const Wrapper = styled.div<{ $open?: boolean }>(
  ({ theme, $open }) => `
  background-color: ${theme.default.backgroundColor};
  position: fixed;
  top: ${theme.layout.navBarHeight};
  bottom: 0;
  width: 37vw;
  right: calc(${$open ? '0px' : theme.layout.rightSidebarWidth} * -1);
  border-left: 1px solid ${theme.layout.stuffBorderColor};
  box-shadow: -8px 0 24px ${theme.modal.shadow};
  transition: right 0.3s linear;
  z-index: 200;

  h3 {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 1px solid ${theme.layout.stuffBorderColor};
    padding: 16px;
  }
`
);

export const HeaderText = styled.div`
  ${({ theme }) => theme.heading?.base};
  font-size: ${({ theme }) => theme.heading.variants[1].fontSize};
  line-height: ${({ theme }) => theme.heading.variants[1].lineHeight};
`;

export const Header = styled.div`
  display: flex;
  justify-content: space-between;
  width: 100%;
  align-items: center;
  height: 61px;
  padding: 0 ${({ theme }) => theme.layout.gutter};
  border-bottom: 1px solid ${({ theme }) => theme.layout.stuffBorderColor};
`;

export const CloseIconButtonWrapper = styled.button`
  background: transparent;
  border: none;
  cursor: pointer;
`;

export const Content = styled.div<{ $open?: boolean }>(
  ({ theme }) => `
  background-color: ${theme.default.backgroundColor};
  overflow-y: auto;
  position: absolute;
  top: 61px;
  bottom: 16px;
  left: 0;
  right: 0;
  padding: 16px ${theme.layout.gutter};
`
);
