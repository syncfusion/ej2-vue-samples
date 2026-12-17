<template>
    <div>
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
                This sample demonstrates importing HTML files and exporting
                editor content as an HTML file.
            </p>
        </div>

        <div id="description">
            <p>
                Use the ImportHTML and ExportHTML toolbar commands to transfer
                HTML content.
            </p>
        </div>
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
    tableExtension
} from '@syncfusion/ej2-vue-richtexteditor-ui';

export default {
    name: 'HtmlImportExport',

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
                tableExtension
            ],

            value:
                '<h3>Modern Web Development Best Practices</h3>' +
                '<p>Building modern web applications requires a combination of clean code, responsive design, and performance optimization. Following established development practices helps teams deliver reliable and maintainable applications.</p>' +
                '<h4>Core Development Principles</h4>' +
                '<ul>' +
                    '<li><strong>Semantic Structure:</strong> Use appropriate HTML elements to improve readability and accessibility.</li>' +
                    '<li><strong>Responsive Design:</strong> Create layouts that adapt to different screen sizes.</li>' +
                    '<li><strong>Performance:</strong> Optimize images, scripts, and stylesheets to reduce loading times.</li>' +
                    '<li><strong>Accessibility:</strong> Follow accessibility guidelines to support all users.</li>' +
                '</ul>',

            toolbarSettings: {
                items: [
                    'Undo', 'Redo', 'ImportHTML', 'ExportHTML', '|',
                    'Bold', 'Italic', 'Underline', 'Strikethrough',
                    'Subscript', 'Superscript', '|',
                    'FontColor', 'BackgroundColor', '|',
                    'Formats', 'Alignment', '|',
                    'Link', 'Image', 'Table', '|',
                    'NumberedList', 'BulletList', '|',
                    'SourceCode'
                ]
            },

            importExportSettings: {
                exportHTML: {
                    fileName: 'rich-text-editor-ui.html'
                }
            }
        };
    }
};
</script>