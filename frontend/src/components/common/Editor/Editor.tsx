import AceEditor, { IAceEditorProps } from 'react-ace';
import 'ace-builds/src-noconflict/ext-searchbox';
import 'ace-builds/src-noconflict/mode-json5';
import 'ace-builds/src-noconflict/mode-protobuf';
import 'ace-builds/src-noconflict/theme-tomorrow';
import { SchemaType } from 'generated-sources';
import React from 'react';
import styled from 'styled-components';

interface EditorProps extends IAceEditorProps {
  isFixedHeight?: boolean;
  schemaType?: string;
}

const Editor = React.forwardRef<AceEditor | null, EditorProps>((props, ref) => {
  const { isFixedHeight, schemaType, ...rest } = props;
  return (
    <AceEditor
      ref={ref}
      mode={
        schemaType === SchemaType.JSON || schemaType === SchemaType.AVRO
          ? 'json5'
          : 'protobuf'
      }
      theme="tomorrow"
      tabSize={2}
      width="100%"
      fontSize={12.5}
      height={
        isFixedHeight
          ? `${(props.value?.split('\n').length || 32) * 20}px`
          : '372px'
      }
      wrapEnabled
      {...rest}
    />
  );
});

Editor.displayName = 'Editor';

export default styled(Editor)`
  &.ace_editor {
    font-family: ${({ theme }) => theme.fonts.mono};
    line-height: 20px;
    border: 1px solid ${({ theme }) => theme.layout.stuffBorderColor};
    border-radius: ${({ theme }) => theme.radius.card};
  }
  &.ace-tomorrow {
    background: transparent;
    .ace_gutter {
      background-color: transparent;
      border-right: 1px solid ${({ theme }) => theme.layout.stuffBorderColor};
    }
    .ace_gutter-active-line {
      background-color: transparent;
      color: ${({ theme }) => theme.default.color.normal};
    }
    .ace_scroller {
      background-color: ${({ theme }) => theme.default.backgroundColor};
    }
    .ace_line {
      color: ${({ theme }) => theme.default.color.normal};
    }
    .ace_cursor {
      color: ${({ theme }) => theme.ksqlDb.query.editor.cursor};
    }
    .ace_active-line {
      background-color: ${({ theme, readOnly }) =>
        readOnly
          ? 'transparent'
          : theme.ksqlDb.query.editor.activeLine.backgroundColor};
    }
    .ace_gutter-cell {
      color: ${({ theme }) => theme.metrics.indicator.lightTextColor};
    }
    .ace_variable {
      color: ${({ theme }) => theme.json.key};
    }
    .ace_string {
      color: ${({ theme }) => theme.json.string};
    }
    .ace_constant.ace_numeric,
    .ace_constant.ace_language {
      color: ${({ theme }) => theme.json.number};
    }
    .ace_paren,
    .ace_punctuation,
    .ace_comment {
      color: ${({ theme }) => theme.json.punctuation};
    }
    .ace_keyword,
    .ace_storage {
      color: ${({ theme }) => theme.json.key};
    }
    .ace_print-margin {
      display: none;
    }
  }
`;
