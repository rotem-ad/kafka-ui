import styled from 'styled-components';

type Props = {
  isOpen?: boolean;
};
export const Svg = styled.svg<Props>`
  display: block;
  & > path {
    stroke: ${({ theme, isOpen }) =>
      isOpen
        ? theme.icons.messageToggleIcon.active
        : theme.icons.messageToggleIcon.normal};
    &:hover {
      stroke: ${({ theme }) => theme.icons.messageToggleIcon.hover};
    }
    &:active {
      stroke: ${({ theme }) => theme.icons.messageToggleIcon.active};
    }
  }
`;
