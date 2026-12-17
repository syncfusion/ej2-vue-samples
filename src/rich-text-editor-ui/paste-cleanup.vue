<template>
    <div>
        <div class="col-lg-9 control-section">
            <div class="content-wrapper">
                <ejs-richtexteditor-ui
                    ref="editor"
                    :extensions="extensions"
                    :value="value"
                    :toolbarSettings="toolbarSettings"
                    :pasteCleanupSettings="pasteCleanupSettings">
                </ejs-richtexteditor-ui>
            </div>
        </div>

        <div class="col-lg-3 property-section">
            <div id="property" title="Properties">
                <div class="form-group">
                    <label>Format Option</label>
                    <ejs-dropdownlist
                        :dataSource="formatOptions"
                        :fields="fields"
                        value="prompt"
                        :change="onFormatChange">
                    </ejs-dropdownlist>
                </div>

                <div class="form-group">
                    <label>Denied Tags</label>
                    <input
                        class="e-input"
                        placeholder="'img[!href]', 'h1'"
                        @blur="updateSetting('deniedTags', $event)">
                </div>

                <div class="form-group">
                    <label>Denied Attributes</label>
                    <input
                        class="e-input"
                        placeholder="'id', 'title'"
                        @blur="updateSetting('deniedAttrs', $event)">
                </div>
            </div>
        </div>

        <div id="action-description">
            <p>
                This example demonstrates the paste cleanup feature of the Rich
                Text Editor UI component. Copy content from MS Word, Visual
                Studio Code, or another website and paste it into the editor
                to clean it up.
            </p>
        </div>

        <div id="description">
            <p>
                The editor cleans pasted HTML content by converting Office
                markup, normalizing styles, and removing unwanted tags, CSS
                styles, and comments. Configure this behavior with
                <code>pasteCleanupSettings</code>.
            </p>
        </div>
    </div>
</template>

<script>
import {
    RichTextEditorUIComponent,
    standardExtension
} from '@syncfusion/ej2-vue-richtexteditor-ui';

import { DropDownListComponent } from '@syncfusion/ej2-vue-dropdowns';

import value from './paste-cleanup-content.json';

export default {
    name: 'PasteCleanup',

    components: {
        'ejs-richtexteditor-ui': RichTextEditorUIComponent,
        'ejs-dropdownlist': DropDownListComponent
    },

    data() {
        return {
            extensions: [standardExtension],

            value,

            fields: {
                text: 'text',
                value: 'value'
            },

            formatOptions: [
                { text: 'Prompt', value: 'prompt' },
                { text: 'Plain Text', value: 'plainText' },
                { text: 'Keep Format', value: 'keepFormat' },
                { text: 'Clean Format', value: 'cleanFormat' }
            ],

            pasteCleanupSettings: {
                prompt: true,
                plainText: false,
                keepFormat: false
            },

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
    },

    methods: {
        getEditor() {
            return this.$refs.editor.ej2Instances;
        },

        onFormatChange(args) {
            const settings = this.getEditor().pasteCleanupSettings;

            settings.prompt = args.value === 'prompt';
            settings.plainText = args.value === 'plainText';
            settings.keepFormat = args.value === 'keepFormat';

            this.getEditor().dataBind();
        },

        updateSetting(name, event) {
            const items = event.target.value
                .trim()
                .split(',')
                .map((item) => item.trim().replace(/^['"]|['"]$/g, ''))
                .filter(Boolean);

            if (items.length) {
                this.getEditor().pasteCleanupSettings[name] = items;
                this.getEditor().dataBind();
            }
        }
    }
};
</script>