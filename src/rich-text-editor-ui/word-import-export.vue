<template>
    <div class="control-section">
        <div class="sample-container">
            <div class="default-section">
                <ejs-richtexteditor-ui
                    :extensions="extensions"
                    :value="value"
                    valueFormat="html"
                    :toolbarSettings="toolbarSettings"
                    :importExportSettings="importExportSettings">
                </ejs-richtexteditor-ui>
            </div>
        </div>
    </div>

    <div id="action-description">
        <p>
            This sample demonstrates importing Word documents and exporting
            editor content as a Word document.
        </p>
    </div>

    <div id="description">
        <p>
            Word import and export are configured with the Rich Text Editor
            service endpoints.
        </p>
    </div>
</template>

<script>
import {
    RichTextEditorUIComponent,
    basicExtension,
    importExportExtension,
    sourceCodeExtension,
    alignmentExtension,
    backgroundColorExtension,
    fontColorExtension,
    imageExtension,
    subscriptExtension,
    superscriptExtension,
    tableExtension,
    checklistExtension
} from '@syncfusion/ej2-vue-richtexteditor-ui';

const hostUrl = 'https://services.syncfusion.com/js/production/';

export default {
    name: 'WordImportExport',

    components: {
        'ejs-richtexteditor-ui': RichTextEditorUIComponent
    },

    data() {
        return {
            extensions: [
                basicExtension,
                importExportExtension,
                sourceCodeExtension,
                alignmentExtension,
                backgroundColorExtension,
                fontColorExtension,
                imageExtension,
                subscriptExtension,
                superscriptExtension,
                tableExtension,
                checklistExtension
            ],

            value:
                '<h3 style="text-align: center;">Software Development Project Proposal</h3>' +
                '<p>' +
                    '<strong>Project:</strong> Customer Management Portal<br>' +
                    '<strong>Prepared By:</strong> Development Team<br>' +
                    '<strong>Department:</strong> Software Engineering' +
                '</p>' +
                '<h4>Project Overview</h4>' +
                '<p>This proposal outlines the development of a centralized Customer Management Portal designed to simplify customer information management, improve team collaboration, and streamline daily business operations.</p>' +
                '<h4>Project Objectives</h4>' +
                '<ul>' +
                    '<li>Develop a user-friendly interface for managing customer records.</li>' +
                    '<li>Implement secure authentication and role-based access control.</li>' +
                    '<li>Provide reporting and analytics capabilities.</li>' +
                '</ul>',

            toolbarSettings: {
                items: [
                    'Undo', 'Redo', 'ImportWord', 'ExportWord', '|',
                    'Bold', 'Italic', 'Underline', 'Strikethrough', 'Subscript', 'Superscript', '|',
                    'FontColor', 'BackgroundColor', '|',
                    'Formats', 'Alignment', '|',
                    'Link', 'Image', 'Table', '|',
                    'NumberedList', 'BulletList', 'Checklist', '|',
                    'SourceCode'
                ]
            },

            importExportSettings: {
                importWord: {
                    serviceUrl: hostUrl + 'api/RichTextEditor/ImportFromWord'
                },
                exportWord: {
                    serviceUrl: hostUrl + 'api/RichTextEditor/ExportToDocx',
                    fileName: 'rich-text-editor-ui.docx'
                }
            }
        };
    }
};
</script>