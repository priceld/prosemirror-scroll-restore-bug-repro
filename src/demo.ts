import 'prosemirror-view/style/prosemirror.css';
import 'prosemirror-menu/style/menu.css';
import 'prosemirror-example-setup/style/style.css';
import 'prosemirror-gapcursor/style/gapcursor.css';

import { exampleSetup } from 'prosemirror-example-setup';
import { DOMParser, Schema } from 'prosemirror-model';
import { schema as baseSchema } from 'prosemirror-schema-basic';
import { EditorState } from 'prosemirror-state';
import { EditorView } from 'prosemirror-view';

const schema = new Schema({
  nodes: baseSchema.spec.nodes,
  marks: baseSchema.spec.marks,
});

const contentElement = document.querySelector('#content-1');
if (!contentElement) {
  throw new Error('Failed to find #content-1');
}
const doc = DOMParser.fromSchema(schema).parse(contentElement);

let state = EditorState.create({
  doc,
  plugins: exampleSetup({
    schema,
    menuBar: false,
  }),
});

const view = new EditorView(document.querySelector('#editor'), {
  state,
  editable: () => false,
});

declare global {
  interface Window {
    view?: EditorView;
  }
}

window.view = view;
