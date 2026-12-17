<template>
    <div>
        <div class="control-section">
            <div class="sample-container">
                <div class="default-section">
                    <div class="tc-options">
                        <label for="user">User</label>
                        <ejs-dropdownlist
                            id="user"
                            :dataSource="agents"
                            :fields="userFields"
                            :value="userId"
                            :valueTemplate="userTemplate"
                            :itemTemplate="userTemplate"
                            width="240"
                            :change="onUserChange">
                        </ejs-dropdownlist>

                        <ejs-checkbox
                            label="Read-only"
                            :checked="readOnly"
                            :change="onReadOnlyChange">
                        </ejs-checkbox>

                        <ejs-checkbox
                            label="Can discard changes"
                            :checked="canDiscard"
                            :change="onDiscardChange">
                        </ejs-checkbox>
                    </div>

                    <ejs-richtexteditor-ui
                        ref="editor"
                        :key="editorKey"
                        :extensions="extensions"
                        :value="value"
                        :height="560"
                        :toolbarSettings="toolbarSettings"
                        :mentionSettings="mentionSettings"
                        :trackChangesSettings="trackChangesSettings"
                        :created="onEditorCreated"
                        :beforeSidebarOpen="onBeforeSidebarOpen"
                        :beforeSidebarClose="onBeforeSidebarClose"
                        :commandExecuted="onCommandExecuted">
                    </ejs-richtexteditor-ui>
                </div>
            </div>
        </div>

        <div id="action-description">
            <p>
                This sample demonstrates how to review tracked changes in the Rich Text Editor UI component.
                The editor opens with pending insertions, deletions, replacements, formatting, alignment and
                block changes by three authors.
            </p>
        </div>

        <div id="description">
            <p>
                The Modern Rich Text Editor records edits as Track Changes when the <code>trackChangesExtension</code>
                is loaded. Use the <b>TrackChanges</b> toolbar item to turn tracking on or off, accept or discard all
                changes, or only selected suggestions, or open and close the Changes panel with
                <b>View Changes</b>. Each change card lists its author, type and description, and provides Accept and
                Discard actions.
            </p>
            <p>
                The <code>trackChangesSettings.user</code> property identifies the current author. Choose an author in
                the <b>User</b> dropdown to switch to that author. Tracking on or off, the pending changes with their
                original authors, and the open or closed Changes panel are kept, and new edits are recorded under the
                selected author. The
                <b>Read-only</b> option locks the document, and <b>Can discard changes</b> controls whether reviewers
                can discard changes.
            </p>
        </div>
    </div>
</template>

<script>
import {
    RichTextEditorUIComponent,
    basicExtension,
    alignmentExtension,
    mentionExtension,
    trackChangesExtension,
    tableExtension,
    imageExtension,
    fontColorExtension,
    backgroundColorExtension,
    checklistExtension,
    calloutExtension,
    codeBlockExtension,
    fontSizeExtension,
    fontFamilyExtension
} from '@syncfusion/ej2-vue-richtexteditor-ui';
import { DropDownListComponent } from '@syncfusion/ej2-vue-dropdowns';
import { CheckBoxComponent } from '@syncfusion/ej2-vue-buttons';
import { TRACK_CHANGES_CONTENT } from './track-changes-content';

// Authors of the sample. Names, profile images and colours are resolved through the mention data source.
const agents = [
    {
        agentId: 'selma-rose', displayName: 'Selma Rose', initials: 'SR', theme: '#2563eb',
        avatarUrl: require('./images/3.png')
    },
    {
        agentId: 'maria', displayName: 'Maria', initials: 'M', theme: '#16a34a',
        avatarUrl: require('./images/1.png')
    },
    {
        agentId: 'camden-kate', displayName: 'Camden Kate', initials: 'CK', theme: '#c026d3',
        avatarUrl: require('./images/9.png')
    }
];

// Author template for the dropdown. The initials show behind the image, and the image is removed if it fails to load.
const userTemplate = '<div class="tc-user"><span class="tc-avatar" style="background: ${theme}">' +
    '<span class="tc-initials">${initials}</span><img src="${avatarUrl}" alt="" onerror="this.remove()" /></span>' +
    '<span>${displayName}</span></div>';

export default {
    name: 'TrackChanges',

    components: {
        'ejs-richtexteditor-ui': RichTextEditorUIComponent,
        'ejs-dropdownlist': DropDownListComponent,
        'ejs-checkbox': CheckBoxComponent
    },

    data() {
        return {
            extensions: [
                basicExtension, alignmentExtension, mentionExtension, trackChangesExtension, tableExtension, imageExtension,
                fontColorExtension, backgroundColorExtension, checklistExtension, calloutExtension, codeBlockExtension,
                fontSizeExtension, fontFamilyExtension
            ],
            agents,
            userTemplate,
            userFields: { text: 'displayName', value: 'agentId' },
            value: TRACK_CHANGES_CONTENT,
            userId: 'selma-rose',
            readOnly: false,
            canDiscard: true,
            // Re-creating the editor on an author switch closes its sidebar, so the open state is kept here.
            isChangesPanelOpen: false,
            // Re-creating the editor on an author switch resets tracking, so the on/off state is kept here.
            // It is updated only from the commandExecuted event, so it always matches the editor.
            isTrackingOn: false,
            editorKey: 0,
            toolbarSettings: {
                items: ['TrackChanges', '|', 'Undo', 'Redo', '|', 'Bold', 'Italic', 'Underline', 'Strikethrough', '|',
                    'Formats', 'Alignment', '|', 'BulletList', 'NumberedList', 'Checklist', '|', 'Table', 'Image', '|',
                    'FontColor', 'BackgroundColor', 'FontName', 'FontSize', '|', 'Callout', 'Quote', 'CodeBlock']
            },
            mentionSettings: {
                dataSource: agents,
                fields: { text: 'displayName', value: 'agentId', color: 'theme', avatarUrl: 'avatarUrl' }
            }
        };
    },

    computed: {
        // The author is read when the editor is created, so a new object is passed after each author switch.
        trackChangesSettings() {
            const agent = this.agents.filter((item) => item.agentId === this.userId)[0];
            return {
                user: { id: agent.agentId, name: agent.displayName, color: agent.theme, avatarUrl: agent.avatarUrl },
                canResolve: this.resolveAllowed
            };
        }
    },

    methods: {
        /**
         * Allows accepting any change, and discarding only when the reviewer option is ticked.
         *
         * @param {Object} change - Change being resolved.
         * @param {string} action - Requested action.
         * @returns {boolean} Whether the action is allowed.
         */
        resolveAllowed(change, action) {
            return action === 'accept' || this.canDiscard;
        },

        // Re-creates the editor for the selected author with the current document. Pending changes are kept.
        onUserChange(args) {
            const editor = this.$refs.editor.ej2Instances;
            this.value = editor.getDocument();
            this.userId = args.value;
            this.editorKey += 1;
        },

        onReadOnlyChange(args) {
            this.readOnly = args.checked;
            const editor = this.$refs.editor.ej2Instances;
            editor.readOnly = this.readOnly;
        },

        onDiscardChange(args) {
            this.canDiscard = args.checked;
            // A new canResolve function refreshes the Discard buttons on the cards.
            const editor = this.$refs.editor.ej2Instances;
            editor.trackChangesSettings.canResolve = this.resolveAllowed;
            editor.dataBind();
        },

        // Restores the Changes panel state after the editor is re-created.
        onEditorCreated() {
            const editor = this.$refs.editor.ej2Instances;
            if (this.isTrackingOn) {
                editor.ui.trackChanges.enableTrackChanges();
            }
            // Read-only is applied after tracking is restored, because the editor ignores enable while read-only.
            editor.readOnly = this.readOnly;
            if (this.isChangesPanelOpen) {
                editor.ui.trackChanges.showChangesPanel();
            }
        },

        onBeforeSidebarOpen(args) {
            if (args.panelId === 'trackChanges') {
                this.isChangesPanelOpen = true;
            }
        },

        onBeforeSidebarClose(args) {
            if (args.panelId === 'trackChanges') {
                this.isChangesPanelOpen = false;
            }
        },

        onCommandExecuted(args) {
            if (args.command === 'enableTrackChanges' || args.command === 'disableTrackChanges') {
                this.isTrackingOn = args.command === 'enableTrackChanges';
            }
        }
    }
};
</script>

<style>
.tc-options {
    align-items: center;
    display: flex;
    flex-wrap: wrap;
    gap: 16px;
    margin-bottom: 12px;
}
.tc-options label {
    font-weight: 600;
}
#user {
    width: 240px;
}
.tc-user {
    align-items: center;
    display: flex;
    gap: 8px;
    line-height: 30px;
    padding-left: 8px;
}
.tc-avatar {
    border-radius: 50%;
    display: inline-flex;
    flex-shrink: 0;
    height: 24px;
    overflow: hidden;
    position: relative;
    width: 24px;
}
.tc-avatar img {
    height: 100%;
    left: 0;
    object-fit: cover;
    position: absolute;
    top: 0;
    width: 100%;
}
.tc-initials {
    align-items: center;
    display: flex;
    font-size: 11px;
    font-weight: 600;
    height: 100%;
    justify-content: center;
    width: 100%;
}
</style>
