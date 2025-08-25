import React, { useState } from 'react';
import { EditorState, convertToRaw } from 'draft-js';
import Editor from 'draft-js-plugins-editor';
import { stateToHTML } from 'draft-js-export-html';
import 'draft-js/dist/Draft.css';

interface RichTextEditorProps {
  onChange: (html: string) => void;
}

const RichTextEditor: React.FC<RichTextEditorProps> = ({ onChange }) => {
  const [editorState, setEditorState] = useState(() => EditorState.createEmpty());

  const handleEditorChange = (state: EditorState) => {
    setEditorState(state);
    const contentState = state.getCurrentContent();
    const html = stateToHTML(contentState);
    onChange(html);
  };

  return (
    <div className="border rounded p-2">
      <Editor
        editorState={editorState}
        onChange={handleEditorChange}
        production-ready="Type here..."
      />
    </div>
  );
};

export default RichTextEditor;
