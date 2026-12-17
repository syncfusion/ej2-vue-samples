<template>
    <div>
        <div class="control-section">
            <div class="sample-container">
                <div class="default-section">
                    <ejs-richtexteditor-ui
                        :extensions="extensions"
                        :value="value"
                        valueFormat="html"
                        placeholder="Type something..."
                        :toolbarSettings="toolbarSettings"
                        :resizeSettings="resizeSettings">
                    </ejs-richtexteditor-ui>
                </div>
            </div>
        </div>

        <div id="action-description">
            <p>
                This sample demonstrates how to enable the resize feature in the
                Rich Text Editor UI component, which lets users resize the editor
                container by dragging the handle placed at the bottom corner of
                the editor.
            </p>
        </div>

        <div id="description">
            <p>
                The <code>resizeSettings</code> property configures the resize
                direction and size limits. Drag the resize handle at the
                bottom-right corner of the editor to adjust its dimensions.
            </p>
        </div>
    </div>
</template>

<script>
import {
    RichTextEditorUIComponent,
    basicExtension,
    resizeExtension,
    backgroundColorExtension,
    fontColorExtension,
    tableExtension,
    checklistExtension,
    imageExtension
} from '@syncfusion/ej2-vue-richtexteditor-ui';

export default {
    name: 'ResizableEditor',

    components: {
        'ejs-richtexteditor-ui': RichTextEditorUIComponent
    },

    data() {
        return {
            extensions: [
                basicExtension,
                resizeExtension,
                backgroundColorExtension,
                fontColorExtension,
                tableExtension,
                checklistExtension,
                imageExtension
            ],

            value:
                '<h3>Resizable Modern Rich Text Editor</h3>' +
                '<p>The Modern Rich Text Editor provides a flexible editing experience with a resizable workspace. You can adjust the editor dimensions to accommodate different types of content and improve your editing workflow.</p>' +
                '<h4>How to Resize</h4>' +
                '<p>Drag the resize handle located at the <strong>bottom-right corner</strong> of the editor to adjust its width and height. The editor automatically adapts to the new dimensions while preserving your content and formatting.</p>' +
                '<h4>Key Features</h4>' +
                '<ul>' +
                    '<li><strong>Flexible dimensions:</strong> Resize the editor horizontally, vertically, or in both directions.</li>' +
                    '<li><strong>Minimum size:</strong> Prevent the editor from becoming too small for comfortable editing.</li>' +
                    '<li><strong>Maximum size:</strong> Control how large the editor can grow within the layout.</li>' +
                    '<li><strong>Content preservation:</strong> Maintain existing text and formatting while resizing.</li>' +
                '</ul>' +
                '<h4>Try It Yourself</h4>' +
                '<p>Resize the editor using the handle at the bottom-right corner. Experiment with different dimensions and observe how the content adjusts to the available space. You can also edit this text using the formatting options available in the toolbar.</p>',

            toolbarSettings: {
                items: [
                    'Undo', 'Redo', '|',
                    'Bold', 'Italic', 'Underline', 'Strikethrough', 'InlineCode', '|',
                    'FontColor', 'BackgroundColor', '|',
                    'Formats', '|',
                    'NumberedList', 'BulletList', 'Checklist', '|',
                    'Quote', 'HorizontalLine', 'Link', 'Table', 'Image'
                ]
            },

            resizeSettings: {
                direction: 'both',
                minWidth: 300,
                minHeight: 150,
                maxHeight: 600
            }
        };
    }
};
</script>