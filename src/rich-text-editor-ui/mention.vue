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
                        :mentionSettings="mentionSettings">
                    </ejs-richtexteditor-ui>
                </div>
            </div>
        </div>

        <div id="action-description">
            <p>
                This sample demonstrates how to mention users in the Modern
                Rich Text Editor. Type <kbd>@</kbd> in the editor and select a
                user from the suggestion list to insert a mention.
            </p>
        </div>

        <div id="description">
            <p>
                The <code>mentionSettings</code> property configures the mention
                feature:
            </p>

            <ul>
                <li>
                    <code>dataSource</code> - The users that can be mentioned.
                    This sample provides six users with their avatar images.
                </li>
                <li>
                    <code>fields</code> - Maps the <code>displayName</code> field
                    to the mention label, the <code>userId</code> field to the
                    stored ID, and the <code>avatarUrl</code> field to the avatar
                    image.
                </li>
                <li>
                    <code>itemTemplate</code> - Renders each suggestion with the
                    avatar and the name of the user.
                </li>
            </ul>

            <p>
                This sample uses the <code>basicExtension</code> for essential
                editing features and the <code>mentionExtension</code> to enable
                mentions. It also uses the <code>checklistExtension</code>,
                <code>imageExtension</code>, <code>tableExtension</code> and
                <code>sourceCodeExtension</code> for the toolbar items.
            </p>
        </div>

    </div>
</template>

<script>
import {
    RichTextEditorUIComponent,
    basicExtension,
    mentionExtension,
    checklistExtension,
    imageExtension,
    tableExtension,
    sourceCodeExtension
} from '@syncfusion/ej2-vue-richtexteditor-ui';

const mentionUsers = [
    { userId: 'maria', displayName: 'Maria Garcia', avatarUrl: require('./images/1.png') },
    { userId: 'liam', displayName: 'Liam Carter', avatarUrl: require('./images/2.png') },
    { userId: 'sophia', displayName: 'Sophia Turner', avatarUrl: require('./images/3.png') },
    { userId: 'ethan', displayName: 'Ethan Brooks', avatarUrl: require('./images/4.png') },
    { userId: 'olivia', displayName: 'Olivia Reed', avatarUrl: require('./images/5.png') },
    { userId: 'noah', displayName: 'Noah Patel', avatarUrl: require('./images/6.png') }
];

const userTemplate = '<div style="display:flex;align-items:center;gap:8px;"><span style="display:inline-flex;width:28px;height:28px;min-width:28px;border-radius:50%;overflow:hidden;">' +
    '<img src="${avatarUrl}" alt="${displayName}" style="width:100%;height:100%;object-fit:cover;" /></span><span>${displayName}</span></div>';

export default {
    name: 'Mention',

    components: {
        'ejs-richtexteditor-ui': RichTextEditorUIComponent
    },

    data() {
        return {
            extensions: [basicExtension, mentionExtension, checklistExtension, imageExtension, tableExtension, sourceCodeExtension],

            value:
                '<h3>Mention in Modern Rich Text Editor</h3>' +
                '<p>Hello <span data-mention-id="maria">@Maria Garcia</span>, welcome to the mention demo of the Modern Rich Text Editor.</p>' +
                '<p>Type @ and select a user from the suggestion list to mention them.</p>',

            toolbarSettings: {
                items: [
                    'Undo', 'Redo', '|',
                    'Bold', 'Italic', 'Underline', 'Strikethrough', '|',
                    'Formats', 'Quote', '|', 'BulletList', 'NumberedList', 'Checklist', '|', 'Link', 'Image', 'Table', '|',
                    'InlineCode', 'SourceCode'
                ]
            },

            mentionSettings: {
                popupWidth: '200px',
                dataSource: mentionUsers,
                fields: { text: 'displayName', value: 'userId', avatarUrl: 'avatarUrl' },
                itemTemplate: userTemplate
            }
        };
    }
};
</script>
