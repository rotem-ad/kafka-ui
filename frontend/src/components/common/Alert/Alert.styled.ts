import styled from 'styled-components';
import { ToastTypes } from 'lib/errorHandling';

export const Alert = styled.div<{ $type: ToastTypes }>`
  background-color: ${({ theme }) => theme.alert.color.info};
  color: ${({ theme }) => theme.default.color.normal};
  border: 1px solid ${({ theme }) => theme.layout.stuffBorderColor};
  width: 420px;
  min-height: 56px;
  border-radius: ${({ theme }) => theme.radius.card};
  padding: 12px 14px;
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  filter: drop-shadow(0px 4px 16px ${({ theme }) => theme.alert.shadow});
  margin-top: 10px;
  line-height: 20px;
`;

export const Title = styled.div<{ $type: ToastTypes }>`
  font-weight: 600;
  font-size: 13px;
  color: ${({ $type, theme }) => theme.alert.text[$type]};
`;

export const Message = styled.div`
  font-weight: normal;
  font-size: 13px;
  color: ${({ theme }) => theme.modal.contentColor};
  margin: 3px 0;

  ol,
  ul {
    padding-left: 25px;
    list-style: auto;
  }
`;
