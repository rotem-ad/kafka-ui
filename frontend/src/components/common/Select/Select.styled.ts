import styled from 'styled-components';
import { hexToRgba } from 'theme/hexToRgba';

interface Props {
  selectSize: 'M' | 'L';
  isLive?: boolean;
  minWidth?: string;
  disabled?: boolean;
  isThemeMode?: boolean;
}

interface OptionProps {
  disabled?: boolean;
}

export const Select = styled.ul<Props>`
  position: relative;
  list-style: none;
  display: flex;
  gap: 6px;
  align-items: center;
  justify-content: space-between;
  height: ${({ theme, selectSize }) => theme.controlHeight[selectSize]};
  background-color: ${({ theme, isThemeMode }) =>
    isThemeMode ? 'transparent' : theme.select.backgroundColor.normal};
  border: 1px
    ${({ theme, disabled, isThemeMode }) => {
      if (isThemeMode) {
        return 'none';
      }
      if (disabled) {
        return theme.select.borderColor.disabled;
      }

      return theme.select.borderColor.normal;
    }}
    solid;
  border-radius: ${({ theme }) => theme.radius.control};
  font-size: 13px;
  width: fit-content;
  padding-left: 10px;
  padding-right: 8px;
  color: ${({ theme, disabled }) =>
    disabled ? theme.select.color.disabled : theme.select.color.normal};
  min-width: ${({ minWidth }) => minWidth || 'auto'};
  cursor: ${({ disabled }) => (disabled ? 'not-allowed' : 'pointer')};
  &:hover {
    color: ${({ theme, disabled }) =>
      disabled ? theme.select.color.disabled : theme.select.color.hover};
    border-color: ${({ theme, disabled }) =>
      disabled
        ? theme.select.borderColor.disabled
        : theme.select.borderColor.hover};
  }
  &:focus {
    outline: none;
    color: ${({ theme }) => theme.select.color.active};
    border-color: ${({ theme }) => theme.select.borderColor.active};
    box-shadow: 0 0 0 3px
      ${({ theme }) => hexToRgba(theme.input.borderColor.focus, 0.2)};
  }
  &:disabled {
    color: ${({ theme }) => theme.select.color.disabled};
    border-color: ${({ theme }) => theme.select.borderColor.disabled};
  }
`;

export const SelectedOptionWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 5px;
  overflow: hidden;
  text-overflow: ellipsis;
`;

export const OptionList = styled.ul`
  position: absolute;
  top: 100%;
  left: 0;
  max-height: 228px;
  margin-top: 4px;
  padding: 4px;
  background-color: ${({ theme }) => theme.dropdown.backgroundColor};
  border: 1px ${({ theme }) => theme.select.optionList.borderColor} solid;
  border-radius: ${({ theme }) => theme.radius.card};
  box-shadow: 0 8px 24px ${({ theme }) => theme.dropdown.shadow};
  font-size: 13px;
  line-height: 20px;
  color: ${({ theme }) => theme.select.color.normal};
  overflow-y: auto;
  z-index: 12;
  max-width: 300px;
  min-width: 100%;
  align-items: center;
  & div {
    white-space: nowrap;
  }
  &::-webkit-scrollbar {
    -webkit-appearance: none;
    width: 7px;
  }

  &::-webkit-scrollbar-thumb {
    border-radius: 6px;
    background-color: ${({ theme }) =>
      theme.select.optionList.scrollbar.backgroundColor};
  }

  &::-webkit-scrollbar:horizontal {
    height: 7px;
  }
`;

export const Option = styled.li<OptionProps>`
  display: flex;
  align-items: center;
  list-style: none;
  padding: 5px 8px;
  border-radius: 6px;
  cursor: ${({ disabled }) => (disabled ? 'not-allowed' : 'pointer')};
  gap: 5px;
  color: ${({ theme, disabled }) =>
    theme.select.color[disabled ? 'disabled' : 'normal']};

  &:hover {
    color: ${({ theme, disabled }) =>
      theme.select.color[disabled ? 'disabled' : 'hover']};
    background-color: ${({ theme, disabled }) =>
      disabled ? 'transparent' : theme.dropdown.item.backgroundColor.hover};
  }

  &:active {
    color: ${({ theme, disabled }) =>
      theme.select.color[disabled ? 'disabled' : 'active']};
    background-color: ${({ theme }) => theme.select.backgroundColor.active};
  }
`;

export const SelectedOption = styled.li<{ isThemeMode?: boolean }>`
  display: flex;
  padding-right: ${({ isThemeMode }) => (isThemeMode ? '' : '8px')};
  list-style-position: inside;
  white-space: nowrap;
  & svg {
    path {
      fill: ${({ theme }) => theme.defaultIconColor};
    }
  }
  & div {
    display: none;
  }
`;
