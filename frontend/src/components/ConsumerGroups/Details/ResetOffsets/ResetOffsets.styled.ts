import { hexToRgba } from 'theme/hexToRgba';
import styled from 'styled-components';
import DatePicker from 'react-datepicker';

export const OffsetsWrapper = styled.div`
  display: flex;
  width: 100%;
  flex-wrap: wrap;
  gap: 16px;
`;

export const DatePickerInput = styled(DatePicker)`
  height: ${({ theme }) => theme.controlHeight.L};
  border: 1px ${({ theme }) => theme.select.borderColor.normal} solid;
  border-radius: ${({ theme }) => theme.radius.control};
  font-size: 13px;
  width: 270px;
  padding-left: 12px;
  background-color: ${({ theme }) => theme.input.backgroundColor.normal};
  color: ${({ theme }) => theme.input.color.normal};
  &::placeholder {
    color: ${({ theme }) => theme.input.color.normal};
  }
  &:hover {
    cursor: pointer;
  }
  &:focus {
    outline: none;
    border-color: ${({ theme }) => theme.input.borderColor.focus};
    box-shadow: 0 0 0 3px
      ${({ theme }) => hexToRgba(theme.input.borderColor.focus, 0.2)};
  }
`;
