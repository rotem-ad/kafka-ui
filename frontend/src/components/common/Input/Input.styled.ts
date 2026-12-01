import styled, { css } from 'styled-components';
import { hexToRgba } from 'theme/hexToRgba';

export interface InputProps {
  inputSize?: 'S' | 'M' | 'L';
  search: boolean;
}

export const Wrapper = styled.div`
  position: relative;
  &:hover {
    svg:first-child {
      fill: ${({ theme }) => theme.input.icon.hover};
    }
  }
  svg:first-child {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    line-height: 0;
    z-index: 1;
    left: 10px;
    right: unset;
    height: 14px;
    width: 14px;
    fill: ${({ theme }) => theme.input.icon.color};
  }
  svg:last-child {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    line-height: 0;
    z-index: 1;
    left: unset;
    right: 10px;
    height: 16px;
    width: 16px;
  }
`;

export const Input = styled.input<InputProps>(
  ({ theme, inputSize, search }) => css`
    background-color: ${theme.input.backgroundColor.normal};
    border: 1px ${theme.input.borderColor.normal} solid;
    border-radius: ${theme.radius.control};
    color: ${theme.input.color.normal};
    height: ${theme.controlHeight[inputSize || 'L']};
    width: 100%;
    padding-left: ${search ? '32px' : '10px'};
    padding-right: 10px;
    font-size: 13px;
    transition:
      border-color 0.12s ease,
      box-shadow 0.12s ease;

    &::placeholder {
      color: ${theme.input.color.placeholder.normal};
      font-size: 13px;
    }
    &:hover {
      border-color: ${theme.input.borderColor.hover};
    }
    &:focus {
      outline: none;
      border-color: ${theme.input.borderColor.focus};
      box-shadow: 0 0 0 3px ${hexToRgba(theme.input.borderColor.focus, 0.2)};
      &::placeholder {
        color: transparent;
      }
    }
    &:disabled {
      color: ${theme.input.color.disabled};
      border-color: ${theme.input.borderColor.disabled};
      background-color: ${theme.input.backgroundColor.disabled};
      cursor: not-allowed;
    }
    &:read-only {
      color: ${theme.input.color.readOnly};
      border: none;
      background-color: ${theme.input.backgroundColor.readOnly};
      &:focus {
        &::placeholder {
          color: ${theme.input.color.placeholder.readOnly};
        }
      }
      cursor: not-allowed;
    }
  `
);

export const FormError = styled.p`
  color: ${({ theme }) => theme.input.error};
  font-size: 12px;
`;

export const InputHint = styled.p`
  font-size: 0.85rem;
  margin-top: 0.25rem;
  color: ${({ theme }) => theme.checkbox.hint};
`;
