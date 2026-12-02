import styled from 'styled-components';

const Navbar = styled.nav`
  display: flex;
  gap: 20px;
  padding: 0 ${({ theme }) => theme.layout.gutter};
  border-bottom: 1px ${({ theme }) => theme.primaryTab.borderColor.nav} solid;
  height: ${({ theme }) => theme.primaryTab.height};
  & a {
    height: ${({ theme }) => theme.primaryTab.height};
    padding: 0;
    margin-bottom: -1px;
    display: flex;
    justify-content: center;
    align-items: center;
    font-weight: 500;
    font-size: 13px;
    white-space: nowrap;
    color: ${({ theme }) => theme.primaryTab.color.normal};
    border-bottom: 2px ${({ theme }) => theme.default.transparentColor} solid;
    &.is-active {
      border-bottom-color: ${({ theme }) =>
        theme.primaryTab.borderColor.active};
      color: ${({ theme }) => theme.primaryTab.color.active};
    }
    &.is-disabled {
      color: ${(props) => props.theme.primaryTab.color.disabled};
      cursor: not-allowed;
    }
    &:hover:not(.is-active, .is-disabled) {
      color: ${({ theme }) => theme.primaryTab.color.hover};
    }
    &:focus-visible {
      outline: 2px solid ${({ theme }) => theme.input.borderColor.focus};
      outline-offset: 2px;
      border-radius: 2px;
    }
  }
`;

export const TabCount = styled.span`
  margin-left: 6px;
  font-size: 11px;
  font-variant-numeric: tabular-nums;
  color: ${({ theme }) => theme.primaryTab.count};
`;

export default Navbar;
