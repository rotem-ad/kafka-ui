import styled from 'styled-components';

export const Wrapper = styled.div`
  background-color: ${({ theme }) => theme.viewer.wrapper.backgroundColor};
  padding: 12px 16px;
  .ace_active-line {
    background-color: ${({ theme }) =>
      theme.default.backgroundColor} !important;
  }
  .ace_editor {
    border: none;
    border-radius: 0;
  }
  .ace_cursor-layer,
  .ace_bracket {
    display: none;
  }
  .ace_line {
    color: ${({ theme }) => theme.viewer.wrapper.color} !important;
  }
`;
