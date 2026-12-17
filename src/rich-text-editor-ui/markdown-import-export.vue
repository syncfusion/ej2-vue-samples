<template>
    <div>
        <div class="control-section">
            <div class="sample-container">
                <div class="default-section">
                    <ejs-richtexteditor-ui
                        :extensions="extensions"
                        :value="value"
                        valueFormat="markdown"
                        :toolbarSettings="toolbarSettings"
                        :importExportSettings="importExportSettings">
                    </ejs-richtexteditor-ui>
                </div>
            </div>
        </div>

        <div id="action-description">
            <p>
                This sample demonstrates importing Markdown files and exporting
                editor content as a Markdown file.
            </p>
        </div>

        <div id="description">
            <p>
                The editor uses Markdown as its value format and exposes
                ImportMarkdown and ExportMarkdown toolbar commands.
            </p>
        </div>
    </div>
</template>

<script>
import {
    RichTextEditorUIComponent,
    basicExtension,
    importExportExtension,
    markdownExtension,
    sourceCodeExtension,
    codeBlockExtension,
    imageExtension,
    tableExtension,
    checklistExtension
} from '@syncfusion/ej2-vue-richtexteditor-ui';

export default {
    name: 'MarkdownImportExport',

    components: {
        'ejs-richtexteditor-ui': RichTextEditorUIComponent
    },

    data() {
        return {
            extensions: [
                basicExtension,
                importExportExtension,
                markdownExtension,
                sourceCodeExtension,
                codeBlockExtension,
                imageExtension,
                tableExtension,
                checklistExtension
            ],

            value:
                '### Software Development Guidelines\n\n' +
                'This document outlines essential guidelines for building reliable, maintainable, and scalable software applications.\n\n' +
                '#### Coding Standards\n\n' +
                '- Follow consistent naming conventions throughout the project.\n' +
                '- Write modular and reusable components.\n' +
                '- Keep functions focused on a single responsibility.\n\n' +
                '#### Development Workflow\n\n' +
                '1. Analyze the requirements and define the implementation approach.\n' +
                '2. Implement the changes following project coding standards.\n' +
                '3. Write unit tests and verify the functionality.\n\n' +
                '```javascript\n' +
                'function greetUser(name) {\n' +
                '    return `Hello, ${name}!`;\n' +
                '}\n' +
                '```',

            toolbarSettings: {
                items: [
                    'Undo', 'Redo', 'ImportMarkdown', 'ExportMarkdown', '|',
                    'Bold', 'Italic', 'Strikethrough', 'Link', 'Image', 'Table', 'CodeBlock', '|',
                    'Formats', '|',
                    'NumberedList', 'BulletList', 'Checklist', '|',
                    'SourceCode'
                ]
            },

            importExportSettings: {
                exportMarkdown: {
                    fileName: 'rich-text-editor-ui.md'
                }
            }
        };
    }
};
</script>