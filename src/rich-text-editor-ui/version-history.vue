<template>
    <div class="control-section">
        <div class="sample-container">
            <div class="default-section">
                <div class="vh-options">
                    <label for="user">User</label>
                    <ejs-dropdownlist
                        id="user"
                        :dataSource="users"
                        :fields="userFields"
                        :value="userId"
                        :valueTemplate="userTemplate"
                        :itemTemplate="userTemplate"
                        width="240"
                        :change="onUserChange">
                    </ejs-dropdownlist>
                </div>
                <ejs-richtexteditor-ui
                    ref="editor"
                    :extensions="extensions"
                    :value="value"
                    :height="560"
                    :toolbarSettings="toolbarSettings"
                    :versionHistorySettings="versionHistorySettings">
                </ejs-richtexteditor-ui>
            </div>
        </div>
    </div>

    <div id="action-description">
        <p>This sample demonstrates how to save and restore versions of a document in the Modern Rich Text Editor. Select the <b>VersionHistory</b> toolbar item to open the History panel.</p>
    </div>

    <div id="description">
        <p>The Modern Rich Text Editor saves versions of the document when the <code>versionHistoryExtension</code> is loaded. Use the <b>VersionHistory</b> toolbar item to open the History panel, where you can save the current revision, view an earlier version and restore it.</p>
        <p>The <code>versionHistorySettings.storage</code> property keeps the saved versions. This sample uses <code>IndexedDbVersionHistoryStorage</code>, and <code>versionHistorySettings.documentId</code> identifies the document whose history is shown.</p>
        <p>Choose a user in the <b>User</b> dropdown. The selected user is recorded as the creator of new versions.</p>
    </div>
</template>

<script>
import {
    RichTextEditorUIComponent,
    basicExtension,
    alignmentExtension, backgroundColorExtension, clearFormatExtension,
    fontColorExtension, imageExtension, tableExtension, checklistExtension,
    versionHistoryExtension,
    IndexedDbVersionHistoryStorage
} from '@syncfusion/ej2-vue-richtexteditor-ui';
import { DropDownListComponent } from '@syncfusion/ej2-vue-dropdowns';
import { VERSION_HISTORY_CONTENT } from './version-history-content';

// Team members who can save and restore versions.
const users = [
    {
        userId: 'selma-rose', displayName: 'Selma Rose', initials: 'SR', theme: '#2563eb',
        avatarUrl: require('./images/3.png')
    },
    {
        userId: 'maria', displayName: 'Maria', initials: 'M', theme: '#16a34a',
        avatarUrl: require('./images/1.png')
    },
    {
        userId: 'camden-kate', displayName: 'Camden Kate', initials: 'CK', theme: '#c026d3',
        avatarUrl: require('./images/9.png')
    }
];

// User template for the dropdown. The initials show behind the image, and the image is removed if it fails to load.
const userTemplate = '<div style="align-items: center; display: flex; gap: 8px; line-height: 30px; padding-left: 8px;">' +
    '<span style="background: ${theme}; border-radius: 50%; display: inline-flex; flex-shrink: 0; height: 24px; overflow: hidden; position: relative; width: 24px;">' +
    '<span style="align-items: center; color: #fff; display: flex; font-size: 11px; font-weight: 600; height: 100%; justify-content: center; width: 100%;">${initials}</span>' +
    '<img src="${avatarUrl}" alt="" onerror="this.remove()" style="height: 100%; left: 0; object-fit: cover; position: absolute; top: 0; width: 100%;" /></span>' +
    '<span>${displayName}</span></div>';

export default {
    name: 'VersionHistory',

    components: {
        'ejs-richtexteditor-ui': RichTextEditorUIComponent,
        'ejs-dropdownlist': DropDownListComponent
    },

    data() {
        return {
            extensions: [basicExtension, alignmentExtension, backgroundColorExtension, clearFormatExtension,
            fontColorExtension, imageExtension, tableExtension, checklistExtension, versionHistoryExtension],
            value: VERSION_HISTORY_CONTENT,
            users,
            userTemplate,
            userFields: { text: 'displayName', value: 'userId' },
            userId: users[0].userId,
            toolbarSettings: {
                items: [
                    'VersionHistory', '|', 'Bold', 'Italic', 'Underline', '|',
                    'FontColor', 'BackgroundColor', '|',
                    'Formats', 'Alignment', 'BulletFormatList', 'NumberFormatList', 'Checklist', '|',
                    'Link', 'Image', 'Table', '|',
                    'ClearFormat', '|',
                    'Undo', 'Redo'
                ]
            },
            versionHistorySettings: {
                storage: new IndexedDbVersionHistoryStorage('rte-version-history-sample'),
                documentId: 'release-notes',
                user: { id: users[0].userId, name: users[0].displayName }
            }
        };
    },

    methods: {
        // The user is read for every new version, so the editor does not need to be re-created.
        onUserChange(args) {
            const selected = this.users.filter((item) => item.userId === String(args.value))[0];
            this.userId = selected.userId;
            const editor = this.$refs.editor.ej2Instances;
            editor.versionHistorySettings.user = { id: selected.userId, name: selected.displayName };
            editor.dataBind();
        }
    }
};
</script>

<style>
.vh-options {
    align-items: center;
    display: flex;
    flex-wrap: wrap;
    gap: 16px;
    margin-bottom: 12px;
}
.vh-options label {
    font-weight: 600;
}
#user {
    width: 240px;
}
</style>
