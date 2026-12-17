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
            This sample demonstrates exporting Rich Text Editor UI content
            as a PDF document.
        </p>
    </div>

    <div id="description">
        <p>
            The ExportPDF toolbar command uses the configured Rich Text
            Editor service endpoint.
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
    name: 'PdfExport',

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
                '<h3 style="text-align: center;">Quarterly Business Performance Report</h3>' +
                '<p style="text-align: center;"><strong>Q3 2026 | Business Operations</strong></p>' +
                '<h4>Executive Summary</h4>' +
                '<p>This report provides an overview of business performance during the third quarter of 2026. It highlights key achievements, operational improvements, and strategic priorities for the upcoming quarter.</p>' +
                '<h4>Key Performance Indicators</h4>' +
                '<table style="width: 100%; border-collapse: collapse;" border="1">' +
                    '<tbody>' +
                        '<tr>' +
                            '<th>Metric</th>' +
                            '<th>Q2 2026</th>' +
                            '<th>Q3 2026</th>' +
                        '</tr>' +
                        '<tr>' +
                            '<td>Revenue</td>' +
                            '<td>$120,000</td>' +
                            '<td>$145,000</td>' +
                        '</tr>' +
                        '<tr>' +
                            '<td>New Customers</td>' +
                            '<td>320</td>' +
                            '<td>410</td>' +
                        '</tr>' +
                    '</tbody>' +
                '</table>' +
                '<h4>Major Achievements</h4>' +
                '<ul>' +
                    '<li>Increased quarterly revenue through improved customer engagement.</li>' +
                    '<li>Launched new product enhancements and performance improvements.</li>' +
                    '<li>Improved customer retention through proactive support initiatives.</li>' +
                '</ul>',

            toolbarSettings: {
                items: [
                    'Undo', 'Redo', 'ExportPDF', '|',
                    'Bold', 'Italic', 'Underline', 'Strikethrough', 'Subscript', 'Superscript', '|',
                    'FontColor', 'BackgroundColor', '|',
                    'Formats', 'Alignment', '|',
                    'Link', 'Image', 'Table', '|',
                    'NumberedList', 'BulletList', 'Checklist', '|',
                    'SourceCode'
                ]
            },

            importExportSettings: {
                exportPDF: {
                    serviceUrl: hostUrl + 'api/RichTextEditor/ExportToPdf',
                    fileName: 'rich-text-editor-ui.pdf'
                }
            }
        };
    }
};
</script>