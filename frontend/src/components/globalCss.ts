import { createGlobalStyle, css } from 'styled-components';

export default createGlobalStyle(
  ({ theme }) => css`
    html {
      font-family: ${theme.fonts.sans};
      font-size: 14px;
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
      background-color: ${theme.default.backgroundColor};
      overflow-x: hidden;
      overflow-y: scroll;
      text-rendering: optimizeLegibility;
      text-size-adjust: 100%;
      color-scheme: ${theme.colorScheme};
      min-width: 300px;
    }

    #root,
    body {
      width: 100%;
      position: relative;
      margin: 0;
      font-family: ${theme.fonts.sans};
      font-size: 13px;
      font-weight: 400;
      line-height: 20px;
      color: ${theme.default.color.normal};
      font-feature-settings: 'cv11', 'ss01';
    }

    article,
    aside,
    figure,
    footer,
    header,
    hgroup,
    section {
      display: block;
    }

    body,
    button,
    input,
    optgroup,
    select,
    textarea {
      font-family: inherit;
    }

    code,
    pre {
      font-family: ${theme.fonts.mono};
      -moz-osx-font-smoothing: auto;
      -webkit-font-smoothing: auto;
      background-color: ${theme.code.backgroundColor};
      color: ${theme.code.color};
      font-size: 12.5px;
      font-weight: 400;
      padding: 2px 6px;
      border-radius: ${theme.radius.chip};
      width: fit-content;
    }

    pre {
      overflow-x: auto;
      white-space: pre;
      word-wrap: normal;

      code {
        background-color: transparent;
        color: currentColor;
        padding: 0;
      }
    }

    a {
      color: ${theme.link.color};
      cursor: pointer;
      text-decoration: none;
      &:hover {
        color: ${theme.link.hoverColor};
      }
    }

    img {
      height: auto;
      max-width: 100%;
    }

    input[type='checkbox'],
    input[type='radio'] {
      vertical-align: middle;
      width: 14px;
      height: 14px;
      accent-color: ${theme.button.primary.backgroundColor.normal};
    }

    hr {
      background-color: ${theme.hr.backgroundColor};
      border: none;
      display: block;
      height: 1px;
      margin: 0;
    }

    ::-webkit-scrollbar {
      width: 8px;
      height: 8px;
    }

    ::-webkit-scrollbar-track {
      background: ${theme.scrollbar.trackColor.normal};
      border-radius: 4px;
    }

    ::-webkit-scrollbar-thumb {
      background: ${theme.scrollbar.thumbColor.normal};
      border: 2px solid ${theme.scrollbar.trackColor.normal};
      border-radius: 4px;
      transition: background-color 0.2s ease;
    }

    ::-webkit-scrollbar-thumb:hover {
      cursor: pointer;
      background: ${theme.scrollbar.thumbColor.active};
    }

    ::-webkit-scrollbar-thumb:active {
      background: ${theme.scrollbar.thumbColor.active};
    }

    ::-webkit-scrollbar-corner {
      background: transparent;
    }

    fieldset {
      border: none;
    }

    /* react-multi-select-component reads its colors from these variables */
    .rmsc.rmsc {
      --rmsc-main: ${theme.input.borderColor.focus};
      --rmsc-hover: ${theme.dropdown.item.backgroundColor.hover};
      --rmsc-selected: ${theme.select.backgroundColor.active};
      --rmsc-border: ${theme.select.borderColor.normal};
      --rmsc-gray: ${theme.input.color.placeholder.normal};
      --rmsc-bg: ${theme.select.backgroundColor.normal};
      --rmsc-radius: ${theme.radius.control};
      color: ${theme.select.color.normal};
      font-size: 13px;
    }

    @keyframes fadein {
      from {
        opacity: 0;
      }
      to {
        opacity: 1;
      }
    }
  `
);
