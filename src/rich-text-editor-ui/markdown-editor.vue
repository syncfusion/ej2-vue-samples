<template>
    <div>
        <div class="control-section">
            <ejs-splitter
                ref="splitter"
                height="450px"
                width="100%"
                :paneSettings="paneSettings"
                :created="onSplitterCreated">
                <div class="markdown-preview-editor-pane">
                    <ejs-richtexteditor-ui
                        ref="editor"
                        :extensions="extensions"
                        height="100%"
                        valueFormat="html"
                        :value="value"
                        :saveInterval="1"
                        :toolbarSettings="toolbarSettings"
                        :importExportSettings="importExportSettings"
                        :commandExecuted="syncEditorToCodeMirror"
                        :change="syncEditorToCodeMirror"
                        :created="initializeCodeMirror">
                    </ejs-richtexteditor-ui>
                </div>
                <div class="markdown-preview-pane">
                    <div class="markdown-preview-header">
                        <h6 class="markdown-preview-title">
                            <b>MARKDOWN PREVIEW</b>
                        </h6>
                        <button
                            type="button"
                            class="e-btn e-flat"
                            @click="copyMarkdownToClipboard">
                            <span class="e-icons e-copy" aria-hidden="true"></span>
                            Copy
                        </button>
                    </div>
                    <div
                        ref="sourcePane"
                        class="markdown-preview-source-pane">
                    </div>
                </div>
            </ejs-splitter>
        </div>
        <div id="action-description">
            <p>
                Edit content in the Rich Text Editor UI and see the generated
                Markdown update in the preview pane.
            </p>
        </div>
        <div id="description">
            <p>
                Use <b>Import Markdown</b> to open a Markdown file or
                <b>Export Markdown</b> to download the current content.
                Click <b>Copy</b> to copy the generated Markdown to the clipboard.
            </p>
        </div>
    </div>
</template>

<script>
import { Browser } from '@syncfusion/ej2-base';
import {
    RichTextEditorUIComponent,
    basicExtension,
    importExportExtension,
    markdownExtension,
    fontFamilyExtension,
    fontSizeExtension,
    backgroundColorExtension,
    fontColorExtension,
    indentOutdentExtension,
    imageExtension,
    tableExtension,
    checklistExtension
} from '@syncfusion/ej2-vue-richtexteditor-ui';
import { SplitterComponent } from '@syncfusion/ej2-vue-layouts';
import CodeMirror from 'codemirror';
import 'codemirror/lib/codemirror.css';
import 'codemirror/mode/markdown/markdown';
import { ToastUtility } from '@syncfusion/ej2-notifications';

export default {
    name: 'MarkdownPreview',

    components: {
        'ejs-richtexteditor-ui': RichTextEditorUIComponent,
        'ejs-splitter': SplitterComponent
    },

    data() {
        return {
            extensions: [
                basicExtension,
                importExportExtension,
                markdownExtension,
                fontFamilyExtension,
                fontSizeExtension,
                backgroundColorExtension,
                fontColorExtension,
                indentOutdentExtension,
                imageExtension,
                tableExtension,
                checklistExtension
            ],
            codeMirrorObj: null,
            paneSettings: [
                { resizable: true, size: '50%', min: '40%' },
                { min: '40%' }
            ],
            value:
                '<h3>Markdown Editor</h3>' +
                '<p>Edit this content to see the Markdown preview update.</p>' +
                '<ul>' +
                    '<li>Format text with <strong>bold</strong> and <em>italic</em>.</li>' +
                    '<li>Add headings, lists, and links.</li>' +
                '</ul>',
            toolbarSettings: {
                items: [
                    'Undo', 'Redo', 'ImportMarkdown', 'ExportMarkdown', '|',
                    'Bold', 'Italic', 'Underline', '|',
                    'FontName', 'FontSize', 'FontColor', 'BackgroundColor', '|',
                    'Formats', 'Outdent', 'Indent', '|',
                    'Link', 'Image', 'Table', '|',
                    'NumberedList', 'BulletList', 'Checklist'
                ]
            },
            importExportSettings: {
                exportMarkdown: {
                    fileName: 'rich-text-editor-ui.md'
                }
            }
        };
    },

    methods: {
        getEditor() {
            return this.$refs.editor && this.$refs.editor.ej2Instances;
        },

        initializeCodeMirror() {
            this.$nextTick(() => {
                this.syncEditorToCodeMirror();
            });
        },

        syncEditorToCodeMirror() {
            const editor = this.getEditor();
            const sourcePane = this.$refs.sourcePane;

            if (!editor || !sourcePane) {
                return;
            }

            if (typeof editor.getMarkdown !== 'function') {
                sourcePane.textContent = 'Markdown extension is unavailable.';
                return;
            }

            const markdown = editor.getMarkdown() || '';

            if (!this.codeMirrorObj) {
                sourcePane.textContent = '';

                this.codeMirrorObj = CodeMirror(sourcePane, {
                    value: markdown,
                    mode: 'text/x-markdown',
                    lineNumbers: true,
                    lineWrapping: true,
                    readOnly: true
                });

                return;
            }

            if (this.codeMirrorObj.getValue() !== markdown) {
                const cursor = this.codeMirrorObj.getCursor();
                const scroll = this.codeMirrorObj.getScrollInfo();

                this.codeMirrorObj.setValue(markdown);
                this.codeMirrorObj.setCursor(cursor);
                this.codeMirrorObj.scrollTo(scroll.left, scroll.top);
            }
        },

        onSplitterCreated() {
            if (Browser.isDevice && this.$refs.splitter) {
                this.$refs.splitter.ej2Instances.orientation = 'Vertical';
            }
        },

        async copyMarkdownToClipboard() {
            this.syncEditorToCodeMirror();

            try {
                const markdown = this.codeMirrorObj
                    ? this.codeMirrorObj.getValue()
                    : this.getEditor().getMarkdown();

                await navigator.clipboard.writeText(markdown || '');

                ToastUtility.show({
                    title: 'Success',
                    icon: 'e-icons e-check',
                    content: 'Markdown copied successfully.',
                    position: { X: 'Right' },
                    cssClass: 'e-toast-success'
                });
            } catch {
                ToastUtility.show({
                    title: 'Error',
                    content: 'Unable to copy Markdown.',
                    position: { X: 'Right' }
                });
            }
        }
    }
};
</script>

<style>
.markdown-preview-editor-pane,
.markdown-preview-pane {
    height: 100%;
    width: 100%;
}

.markdown-preview-pane {
    display: flex;
    flex-direction: column;
    min-width: 0;
}

.markdown-preview-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 8px 12px;
}

.markdown-preview-title {
    margin: 0;
}

.markdown-preview-source-pane {
    flex: 1;
    min-height: 0;
    min-width: 0;
}

.markdown-preview-source-pane .CodeMirror {
    height: 100%;
}
</style>