import { autocompletion, completeFromList } from "@codemirror/autocomplete";
import { indentWithTab } from "@codemirror/commands";
import { javascript, javascriptLanguage } from "@codemirror/lang-javascript";
import { HighlightStyle, syntaxHighlighting } from "@codemirror/language";
import { EditorState } from "@codemirror/state";
import { EditorView, keymap } from "@codemirror/view";
import { tags } from "@lezer/highlight";
import { basicSetup } from "codemirror";
import glslFunctions from "hydra-synth/src/glsl/glsl-functions.js";

// Colors are the page tokens, so the editor stays inside the palette.
const theme = EditorView.theme(
  {
    "&": { height: "100%", color: "var(--fg)", backgroundColor: "transparent" },
    "&.cm-focused": { outline: "none" },
    ".cm-scroller": { fontFamily: "var(--font-code)", lineHeight: "1.7" },
    ".cm-content": {
      padding: "var(--space-s) 0",
      caretColor: "var(--accent)",
      textShadow: "0 0 0.75rem var(--bg), 0 0 0.25rem var(--bg)",
    },
    ".cm-cursor, .cm-dropCursor": { borderLeft: "0.125rem solid var(--accent)" },
    ".cm-gutters": {
      backgroundColor: "transparent",
      color: "var(--fg-muted)",
      border: "none",
    },
    ".cm-activeLine": { backgroundColor: "var(--code-active-line)" },
    ".cm-activeLineGutter": { backgroundColor: "transparent", color: "var(--fg)" },
    "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection":
      { backgroundColor: "var(--code-selection)" },
    ".cm-matchingBracket, &.cm-focused .cm-matchingBracket": {
      backgroundColor: "transparent",
      outline: "1px solid var(--accent)",
    },
    ".cm-searchMatch": { backgroundColor: "var(--code-selection)" },
    ".cm-selectionMatch": { backgroundColor: "var(--code-active-line)" },
    ".cm-panels": { backgroundColor: "var(--bg-raised)", color: "var(--fg)" },
    ".cm-panels-bottom": { borderTop: "1px solid var(--line)" },
    ".cm-panel input, .cm-panel button": { font: "inherit", color: "var(--fg)" },
    ".cm-textfield": { backgroundColor: "var(--bg)", border: "1px solid var(--line)" },
    ".cm-button": {
      backgroundImage: "none",
      backgroundColor: "var(--bg)",
      border: "1px solid var(--line)",
    },
    ".cm-tooltip": {
      backgroundColor: "var(--bg-raised)",
      border: "1px solid var(--line)",
    },
    ".cm-tooltip-autocomplete > ul > li[aria-selected]": {
      backgroundColor: "var(--accent-faint)",
      color: "var(--fg)",
    },
    ".cm-completionDetail": { color: "var(--fg-muted)" },
  },
  { dark: true },
);

const highlight = HighlightStyle.define([
  { tag: [tags.keyword, tags.number, tags.bool], color: "var(--accent)" },
  { tag: [tags.comment, tags.string, tags.punctuation], color: "var(--fg-muted)" },
  { tag: [tags.variableName, tags.propertyName], color: "var(--fg)" },
]);

// Autocomplete knows Hydra's functions, with their inputs and defaults as the hint.
const hydraCompletions = javascriptLanguage.data.of({
  autocomplete: completeFromList(
    [...glslFunctions(), { name: "palette", inputs: [] }].map(
      ({ name, type, inputs }) => ({
        label: name,
        type: "function",
        detail: `(${inputs.map((input) => `${input.name} = ${input.default}`).join(", ")})`,
        info: type,
      }),
    ),
  ),
});

// The editor's state. `onChange.current` gets the new text on every edit (a ref, so the editor never
// needs rebuilding). The run, hide and format keys are not bound here: Editor catches them for the
// whole screen, before they reach CodeMirror.
export function editorState(doc, onChange, attributes) {
  return EditorState.create({
    doc,
    extensions: [
      basicSetup,
      keymap.of([indentWithTab]),
      javascript(),
      hydraCompletions,
      autocompletion({ activateOnTyping: true }),
      theme,
      syntaxHighlighting(highlight),
      EditorView.lineWrapping,
      EditorView.contentAttributes.of({ translate: "no", ...attributes }),
      EditorView.updateListener.of((update) => {
        if (update.docChanged) onChange.current(update.state.doc.toString());
      }),
    ],
  });
}
