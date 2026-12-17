<template>
    <div>
        <div class="control-section">
            <div class="sample-container">
                <div class="default-section">
                    <ejs-richtexteditor-ui
                        :extensions="extensions"
                        :value="value"
                        valueFormat="html"
                        :toolbarSettings="toolbarSettings">
                    </ejs-richtexteditor-ui>
                </div>
            </div>
        </div>

        <div id="action-description">
            <p>
                This sample demonstrates how to find and replace text in the
                Rich Text Editor UI component.
            </p>
        </div>

        <div id="description">
            <p>
                Click <b>Find and Replace</b> on the toolbar, or press
                <kbd>Ctrl</kbd> + <kbd>F</kbd> (<kbd>Cmd</kbd> + <kbd>F</kbd>
                on Mac) or <kbd>Ctrl</kbd> + <kbd>H</kbd> inside the editor.
            </p>

            <ul>
                <li><b>Match Case</b> matches the exact letter case of the search term.</li>
                <li><b>Match Whole Word</b> matches complete words only.</li>
                <li><b>Find in Selection</b> limits the search to the selected content.</li>
                <li><b>Replace</b> replaces the current match.</li>
                <li><b>Replace All</b> replaces every match in the search scope.</li>
            </ul>

            <p>
                The <code>findReplaceExtension</code> enables the
                <code>FindReplace</code> toolbar item and search panel.
            </p>
        </div>
    </div>
</template>

<script>
import {
    RichTextEditorUIComponent,
    basicExtension,
    findReplaceExtension,
    backgroundColorExtension,
    fontColorExtension,
    imageExtension,
    tableExtension,
    checklistExtension
} from '@syncfusion/ej2-vue-richtexteditor-ui';

export default {
    name: 'FindReplace',

    components: {
        'ejs-richtexteditor-ui': RichTextEditorUIComponent
    },

    data() {
        return {
            extensions: [
                basicExtension,
                findReplaceExtension,
                backgroundColorExtension,
                fontColorExtension,
                imageExtension,
                tableExtension,
                checklistExtension
            ],

            value:
                '<h3>Editor Feature Guide</h3>' +
                '<p>The Editor lets you create and edit rich content. Every editor action can be undone, and the editor keeps the selection after each command.</p>' +
                '<p>Try the following search and replace operations:</p>' +
                '<ul>' +
                    '<li><p>Search for <strong>editor</strong> to find matching occurrences. Enable <strong>Match Case</strong> to find only lowercase occurrences.</p></li>' +
                    '<li><p>Search for <strong>cat</strong> to match cat, catalog, and category. Enable <strong>Match Whole Word</strong> to find only complete word matches.</p></li>' +
                    '<li><p>Replace <strong>color</strong> with colour using <strong>Replace</strong> or <strong>Replace All</strong>, then press Ctrl+Z to undo the changes.</p></li>' +
                    '<li><p>Select the paragraph containing cat, catalog, and category, enable <strong>Find in Selection</strong>, and search for cat to find matches within the selected content.</p></li>' +
                '</ul>' +
                '<p>The cat sat on the catalog next to the category list.</p>' +
                '<p>Pick a text color, a background color, and a border color. The EDITOR applies each color to the selection.</p>',

            toolbarSettings: {
                items: [
                    'FindReplace', '|',
                    'Bold', 'Italic', 'Underline', '|',
                    'FontColor', 'BackgroundColor', '|',
                    'Formats', '|',
                    'BulletList', 'NumberedList', 'Checklist', '|',
                    'Link', 'Image', 'Table', '|',
                    'Undo', 'Redo'
                ]
            }
        };
    }
};
</script>