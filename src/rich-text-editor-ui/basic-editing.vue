<template>
    <div>
        <div class="control-section">
            <div class="sample-container">
                <div class="default-section">
                    <ejs-richtexteditor-ui
                        :extensions="extensions"
                        :toolbarSettings="toolbarSettings"
                        :value="value"
                        placeholder="Type something.">
                    </ejs-richtexteditor-ui>
                </div>
            </div>
        </div>

        <div id="action-description">
            <p>
                This sample demonstrates the Rich Text Editor UI component with a basic toolbar configured
                for essential editing tasks. The toolbar includes bold, italic, underline, strikethrough,
                subscript, superscript, text and background colors, text formats, alignment, links, images,
                tables, numbered lists, bulleted lists, checklists, and quotes. The
                <code>SourceCode</code> toolbar item switches between the editor and the HTML source view.
            </p>
        </div>

        <div id="description">
            <p>
                This configuration is designed for a lightweight editing experience. It uses the default editor
                setup so you can create and edit content with standard formatting tools while keeping the
                integration simple.
            </p>
        </div>
    </div>
</template>

<script>
import {
    RichTextEditorUIComponent, basicExtension, alignmentExtension,
    backgroundColorExtension, fontColorExtension, imageExtension,
    subscriptExtension, superscriptExtension, tableExtension,
    sourceCodeExtension, checklistExtension
} from '@syncfusion/ej2-vue-richtexteditor-ui';
import { EDITOR_CONTENT } from './basic-editing-content';

export default {
    components: {
        'ejs-richtexteditor-ui': RichTextEditorUIComponent
    },

    data() {
        return {
            extensions: [
                basicExtension, alignmentExtension, backgroundColorExtension,
                fontColorExtension, imageExtension, subscriptExtension,
                superscriptExtension, tableExtension, sourceCodeExtension,
                checklistExtension
            ],
            value: EDITOR_CONTENT,
            toolbarSettings: {
                items: [
                    'Undo', 'Redo', '|',
                    'Bold', 'Italic', 'Underline', 'Strikethrough', 'Subscript', 'Superscript', '|',
                    'FontColor', 'BackgroundColor', '|',
                    'Formats', 'Alignment', '|',
                    'Link', 'Image', 'Table', '|',
                    'NumberedList', 'BulletList', 'Checklist', '|',
                    'Quote', 'SourceCode'
                ]
            }
        };
    }
};
</script>