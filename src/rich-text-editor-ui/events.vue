<template>
    <div>
        <div class="col-lg-9 control-section">
            <div class="content-wrapper">
                <ejs-richtexteditor-ui
                    ref="editor"
                    :extensions="extensions"
                    :toolbarSettings="toolbarSettings"
                    :slashCommandSettings="slashCommandSettings"
                    :imageSettings="imageSettings"
                    :created="onCreated"
                    :destroyed="onDestroyed"
                    :focus="onFocus"
                    :blur="onBlur"
                    :change="onChange"
                    :beforeCommandExecute="onBeforeCommandExecute"
                    :commandExecuted="onCommandExecuted"
                    :beforeKeyAction="onBeforeKeyAction"
                    :beforeDialogOpen="onBeforeDialogOpen"
                    :beforeDialogClose="onBeforeDialogClose"
                    :beforeFileUpload="onBeforeFileUpload"
                    :beforeFileDrop="onBeforeFileDrop"
                    :fileSelected="onFileSelected"
                    :fileUploading="onFileUploading"
                    :fileUploadSuccess="onFileUploadSuccess"
                    :fileUploadFailed="onFileUploadFailed"
                    :fileRemoving="onFileRemoving"
                    :resizeStart="onResizeStart"
                    :resizing="onResizing"
                    :resizeStop="onResizeStop"
                    :beforePasteCleanup="onBeforePasteCleanup"
                    :afterPasteCleanup="onAfterPasteCleanup">
                </ejs-richtexteditor-ui>
            </div>
        </div>

        <div class="col-lg-3 property-section">
            <table id="property" title="Event Trace">
                <tbody>
                    <tr>
                        <td>
                            <div class="eventarea" style="height:245px;overflow:auto">
                                <span
                                    id="EventLog"
                                    v-html="eventLog">
                                </span>
                            </div>
                        </td>
                    </tr>
                    <tr>
                        <td>
                            <div class="evtbtn" style="padding-bottom:10px">
                                <button
                                    class="e-btn e-primary"
                                    @click="clearLog">
                                    Clear
                                </button>
                            </div>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>

        <div id="action-description">
            <p>
                This sample demonstrates the events that trigger on every action
                of the Rich Text Editor UI.
            </p>
        </div>

        <div id="description">
            <p>
                The Rich Text Editor UI triggers events based on user actions and
                editor interactions. The events can be used as an extension
                point to perform custom operations.
            </p>
            <ul>
                <li><code>created</code> - Triggers when the control is created.</li>
                <li><code>destroyed</code> - Triggers when the control is destroyed.</li>
                <li><code>focus</code> - Triggers when the editor is in focus.</li>
                <li><code>blur</code> - Triggers when focused out of the editor.</li>
                <li><code>change</code> - Triggers when the content of the editor is changed.</li>
                <li><code>beforeCommandExecute</code> - Triggers before every command runs.</li>
                <li><code>commandExecuted</code> - Triggers after every command that ran, with its status.</li>
                <li><code>beforeKeyAction</code> - Triggers before the editor handles Enter, Backspace or Delete.</li>
                <li><code>beforeDialogOpen</code> - Triggers before a built-in dialog is opened.</li>
                <li><code>beforeDialogClose</code> - Triggers before a built-in dialog is closed.</li>
                <li><code>beforeFileUpload</code> - Triggers before a file is uploaded.</li>
                <li><code>beforeFileDrop</code> - Triggers when a file is dropped into the editor.</li>
                <li><code>fileSelected</code> - Triggers when a file is selected for upload.</li>
                <li><code>fileUploading</code> - Triggers when the selected file begins to upload.</li>
                <li><code>fileUploadSuccess</code> - Triggers when the file is successfully uploaded.</li>
                <li><code>fileUploadFailed</code> - Triggers when there is an error during the file upload.</li>
                <li><code>fileRemoving</code> - Triggers when the selected file is removed.</li>
            </ul>
            <p><b>Enabling Extensions</b></p>
            <p>
                The above features are provided as extensions and have to be included in your application. To use them,
                add the required extensions to the <code>extensions</code> collection of the editor. For example, to use
                image and link, use <code>standardExtension</code> or list the individual extensions using
                <code>extensions: [imageExtension, linkExtension]</code>.
            </p>
        </div>
    </div>
</template>

<script>
import { RichTextEditorUIComponent,standardExtension } from '@syncfusion/ej2-vue-richtexteditor-ui';

const hostUrl = 'https://services.syncfusion.com/js/production/';

export default {
    name: 'Events',

    components: {
        'ejs-richtexteditor-ui': RichTextEditorUIComponent
    },

    data() {
        return {
            extensions: [standardExtension],
            eventLog: '',

            toolbarSettings: {
                items: [
                    'Undo', 'Redo', '|',
                    'Bold', 'Italic', 'Underline', 'Strikethrough', 'InlineCode', '|',
                    'Link', 'Image', 'Video', 'Audio', 'Table', 'CodeBlock', 'HorizontalLine', 'Quote', '|',
                    'Formats', 'Alignment', 'LineHeight', 'Callout', '|',
                    'BulletFormatList', 'NumberFormatList', 'Checklist', '|',
                    'Outdent', 'Indent', '|',
                    'FontColor', 'BackgroundColor', 'FontName', 'FontSize', '|',
                    'LowerCase', 'UpperCase', '|',
                    'Superscript', 'Subscript', '|',
                    'ClearFormat'
                ],
                itemClicked: this.onItemClick
            },

            slashCommandSettings: {
                enable: true,
                itemSelect: this.onSlashCommandItemSelect
            },

            imageSettings: {
                uploadUrl: hostUrl + 'api/RichTextEditor/SaveFile',
                removeUrl: hostUrl + 'api/RichTextEditor/DeleteFile',
                imageUrl: hostUrl + 'RichTextEditor/'
            }
        };
    },

    methods: {
        appendLog(message) {
            this.eventLog = `${message}<hr>${this.eventLog}`;
        },

        clearLog() {
            this.eventLog = '';
        },

        onCreated() {
            this.appendLog(
                'Rich Text Editor UI <b>created</b> event called'
            );
        },

        onDestroyed() {
            this.appendLog(
                'Rich Text Editor UI <b>destroyed</b> event called'
            );
        },

        onFocus() {
            this.appendLog(
                'Rich Text Editor UI <b>focus</b> event called'
            );
        },

        onBlur() {
            this.appendLog(
                'Rich Text Editor UI <b>blur</b> event called'
            );
        },

        onChange() {
            this.appendLog(
                'Rich Text Editor UI <b>change</b> event called'
            );
        },

        onBeforeCommandExecute(args) {
            this.appendLog(
                `<b>${args.command}</b> command is about to execute`
            );
        },

        onCommandExecuted(args) {
            this.appendLog(
                `<b>${args.command}</b> command is executed with status <b>${args.status}</b>`
            );
        },

        onBeforeKeyAction(args) {
            this.appendLog(
                `<b>${args.key}</b> key action is about to run`
            );
        },

        onItemClick(args) {
            this.appendLog(
                `Rich Text Editor UI <b>toolbar click</b> event called`
            );
        },

        onBeforeDialogOpen() {
            this.appendLog(
                'Rich Text Editor UI <b>beforeDialogOpen</b> event called'
            );
        },

        onBeforeDialogClose() {
            this.appendLog(
                'Rich Text Editor UI <b>beforeDialogClose</b> event called'
            );
        },

        onBeforeFileUpload() {
            this.appendLog(
                'Rich Text Editor UI <b>beforeFileUpload</b> event called'
            );
        },

        onBeforeFileDrop() {
            this.appendLog(
                'Rich Text Editor UI <b>beforeFileDrop</b> event called'
            );
        },

        onSlashCommandItemSelect() {
            this.appendLog(
                'Rich Text Editor UI <b>slashCommanditemSelect</b> event called'
            );
        },

        onFileSelected() {
            this.appendLog(
                'Rich Text Editor UI <b>fileSelected</b> event called'
            );
        },

        onFileUploading() {
            this.appendLog(
                'Rich Text Editor UI <b>fileUploading</b> event called'
            );
        },

        onFileUploadSuccess() {
            this.appendLog(
                'Rich Text Editor UI <b>fileUploadSuccess</b> event called'
            );
        },

        onFileUploadFailed() {
            this.appendLog(
                'Rich Text Editor UI <b>fileUploadFailed</b> event called'
            );
        },

        onFileRemoving() {
            this.appendLog('Rich Text Editor UI <b>fileRemoving</b> event called');
        },

        onResizeStart() { 
            this.appendLog('Rich Text Editor UI <b>resizeStart</b> event called'); 
        },

        onResizing() { 
            this.appendLog('Rich Text Editor UI <b>resizing</b> event called'); 
        },

        onResizeStop() { 
            this.appendLog('Rich Text Editor UI <b>resizeStop</b> event called'); 
        },

        onBeforePasteCleanup() { 
            this.appendLog('Rich Text Editor UI <b>beforePasteCleanup</b> event called'); 
        },

        onAfterPasteCleanup() { 
            this.appendLog('Rich Text Editor UI <b>afterPasteCleanup</b> event called'); 
        }
    }
};
</script>

<style>
#EventLog b {
    color: #018607;
}

#EventLog hr {
    margin: 1px 10px 1px 0;
    border-top: 1px solid #eee;
}

.eventarea {
    padding: 8px;
}

.editor-properties div {
    padding-left: 0;
}
</style>