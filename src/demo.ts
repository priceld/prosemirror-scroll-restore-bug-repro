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

function loadContent(contentId: string) {
  const contentElement = document.querySelector(`#${contentId}`);
  if (!contentElement) {
    throw new Error(`Failed to find #${contentId}`);
  }
  return DOMParser.fromSchema(schema).parse(contentElement);
}

const doc = loadContent('content-1');

let workaround = false;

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

// Register tab button click handlers
const tabButtons = document.querySelectorAll('.tab-button');
tabButtons.forEach((button) => {
  button.addEventListener('click', (e) => {
    if (!(e.target instanceof HTMLButtonElement)) return;
    const target = e.target;
    const contentId = target.dataset.content;

    if (!contentId) return;

    // Update active tab styling
    tabButtons.forEach((btn) => btn.classList.remove('active'));
    target.classList.add('active');

    const newDoc = loadContent(contentId);

    if (!workaround) {
      const tr = view.state.tr.replaceWith(
        0,
        view.state.doc.content.size,
        newDoc.content,
      );
      view.dispatch(tr);
    } else {
      const newState = EditorState.create({
        doc: newDoc,
        plugins: exampleSetup({
          schema,
          menuBar: false,
        }),
      });
      view.updateState(newState);
    }
  });
});

// Register workaround checkbox handler
const workaroundCheckbox = document.querySelector('#workaround-checkbox');
if (workaroundCheckbox instanceof HTMLInputElement) {
  workaroundCheckbox.addEventListener('change', (e) => {
    if (e.target instanceof HTMLInputElement) {
      workaround = e.target.checked;
    }
  });
}
