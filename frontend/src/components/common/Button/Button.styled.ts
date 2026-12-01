import styled from 'styled-components';
import { hexToRgba } from 'theme/hexToRgba';

export interface ButtonProps {
  buttonType: 'primary' | 'secondary' | 'danger' | 'text';
  buttonSize: 'S' | 'M' | 'L';
}

const StyledButton = styled.button<ButtonProps>`
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: ${({ buttonSize }) => (buttonSize === 'S' ? '0 8px' : '0 12px')};
  border: 1px solid
    ${({ buttonType, theme }) => {
      if (buttonType === 'secondary') return theme.button.border.normal;
      if (buttonType === 'text') return 'transparent';
      return theme.button[buttonType].backgroundColor.normal;
    }};
  border-radius: ${({ theme }) => theme.radius.control};
  white-space: nowrap;
  transition:
    background-color 0.12s ease,
    border-color 0.12s ease,
    color 0.12s ease;

  background: ${({ buttonType, theme }) =>
    theme.button[buttonType].backgroundColor.normal};

  color: ${({ buttonType, theme }) => theme.button[buttonType].color.normal};
  height: ${({ theme, buttonSize }) => theme.button.height[buttonSize]};
  font-size: ${({ theme, buttonSize }) => theme.button.fontSize[buttonSize]};
  font-weight: 500;
  line-height: 20px;

  &:hover {
    background: ${({ buttonType, theme }) =>
      theme.button[buttonType].backgroundColor.hover};
    border-color: ${({ buttonType, theme }) => {
      if (buttonType === 'secondary') return theme.button.border.hover;
      if (buttonType === 'text') return 'transparent';
      return theme.button[buttonType].backgroundColor.hover;
    }};
    color: ${({ buttonType, theme }) => theme.button[buttonType].color.hover};
    cursor: pointer;
  }

  &:active {
    background: ${({ buttonType, theme }) =>
      theme.button[buttonType].backgroundColor.active};
    color: ${({ buttonType, theme }) => theme.button[buttonType].color.active};
  }

  &:focus-visible {
    outline: none;
    box-shadow: 0 0 0 3px
      ${({ theme }) => hexToRgba(theme.input.borderColor.focus, 0.35)};
  }

  &:disabled {
    cursor: not-allowed;
    border-color: ${({ buttonType, theme }) => {
      if (buttonType === 'text') return 'transparent';
      if (buttonType === 'secondary') return theme.button.border.normal;
      return theme.button[buttonType].backgroundColor.disabled;
    }};
    background: ${({ buttonType, theme }) =>
      theme.button[buttonType].backgroundColor.disabled};
    color: ${({ buttonType, theme }) =>
      theme.button[buttonType].color.disabled};
  }

  & a {
    color: ${({ theme }) => theme.button.primary.color.normal};
  }

  & svg {
    flex: none;
    fill: ${({ theme, disabled, buttonType }) =>
      disabled
        ? theme.button[buttonType].color.disabled
        : theme.button[buttonType].color.normal};
  }

  & svg[stroke],
  & svg [stroke] {
    stroke: currentColor;
  }
`;

export default StyledButton;
