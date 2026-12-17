<template>
    <div>
        <div class="control-section">
            <div class="sample-container">
                <div class="default-section">
                    <ejs-richtexteditor-ui
                        ref="editor"
                        :extensions="extensions"
                        :slashCommandSettings="slashCommandSettings"
                        :toolbarSettings="toolbarSettings"
                        placeholder='Type "/" and choose format.'>
                    </ejs-richtexteditor-ui>
                </div>
            </div>
        </div>

        <div id="action-description">
            <p>
                This sample demonstrates the <code>SlashCommand</code> feature of the
                Rich Text Editor UI, which allows users to apply formatting such as
                headings, lists, blockquotes, and tables, as well as execute custom
                commands within the editor.
            </p>
        </div>

        <div id="description">
            <p>
                In this example, the slash command menu is enabled by setting the <code>enable</code> property within
                <code>slashCommandSettings</code> to <code>true</code>.
            </p>
            <p>
                This example includes two custom slash command items that allow
                users to insert
            </p>
            <p><strong>Enabling the Slash Command Extension</strong></p>
            <p>
                The <code>SlashCommand</code> feature is provided as an extension. To use it, add the extension to the
                <code>extensions</code> collection of the editor. This sample uses the <code>standardExtension</code>
                preset, which bundles the everyday built-in extensions (Comments, Track Changes, Version History and Collaboration are opt-in). To enable only the slash command feature, list the
                individual <code>slashCommandExtension</code> instead.
            </p>
        </div>
    </div>
</template>

<script>
import {
    RichTextEditorUIComponent,
    basicExtension,
    slashCommandExtension,
    checklistExtension,
    collapsibleExtension,
    calloutExtension,
    imageExtension,
    tableExtension,
    alignmentExtension,backgroundColorExtension,fontColorExtension,subscriptExtension,superscriptExtension,sourceCodeExtension
} from '@syncfusion/ej2-vue-richtexteditor-ui';

export default {
    name: 'Overview',

    components: {
        'ejs-richtexteditor-ui': RichTextEditorUIComponent
    },

    data() {
        return {
            extensions: [basicExtension, slashCommandExtension, checklistExtension, collapsibleExtension, calloutExtension, imageExtension, tableExtension,alignmentExtension,backgroundColorExtension,fontColorExtension,subscriptExtension,superscriptExtension,sourceCodeExtension],
            slashCommandSettings: {
                items: ['Paragraph', 'Heading 1', 'Heading 2', 'Heading 3', 'Heading 4', 'NumberedList', 'BulletList', 'Checklist', 'Blockquote', 'Table', 'Link', 'Image', 'Collapsible Paragraph', 'Collapsible Heading 1', 'Collapsible Heading 2', 'Collapsible Heading 3', 'Collapsible Heading 4', 'Info', 'Warning', 'Error', 'Success', 'Note', { text: 'Meeting Notes', description: 'Insert a meeting note template', type: 'Custom', command: 'MeetingNotes', iconCss: 'e-icons e-description' }, { text: 'Signature', description: 'Insert a signature template', type: 'Custom', command: 'Signature', iconCss: 'e-icons e-user' }],
                itemSelect: this.onItemSelect
            },
            toolbarSettings: {
                items: [
                    'Undo', 'Redo', '|',
                    'Bold', 'Italic', 'Underline', 'Strikethrough', 'Subscript', 'Superscript', '|',
                    'FontColor', 'BackgroundColor', '|',
                    'Formats', 'Alignment', '|',
                    'Link', 'Image', 'Table', 'Collapsible', '|',
                    'NumberedList', 'BulletList', 'Checklist', '|',
                    'Quote', 'SourceCode'
                ]
            }
        };
    },

    methods: {
        onItemSelect(args) {
            const content = args.itemData.command === 'MeetingNotes'
                ? '<h3>Meeting Notes</h3><table style="width:100%; border-collapse: collapse;" border="1"><tbody><tr><td><strong>Attendees</strong></td><td></td></tr><tr><td><strong>Date & Time</strong></td><td></td></tr><tr><td><strong>Agenda</strong></td><td></td></tr><tr><td><strong>Discussed Items</strong></td><td></td></tr><tr><td><strong>Action Items</strong></td><td></td></tr></tbody></table>'
                : args.itemData.command === 'Signature'
                    ? '<p></p><p>Warm regards,</p><p>John Doe<br>Event Coordinator<br>ABC Company</p>'
                    : null;
            if (content) {
                this.$refs.editor.ej2Instances.commands().insertContent().content(content).apply();
            }
        }
    }
};
</script>