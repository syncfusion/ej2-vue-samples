<template>
    <div>
        <div class="control-section e-rte-custom-tbar-section">
            <div class="sample-container">
                <div class="default-section" id="rteSection">

                    <ejs-richtexteditor-ui
                        ref="rteObj"
                        :extensions="extensions"
                        :value="value"
                        valueFormat="html"
                        :toolbarSettings="toolbarSettings"
                        :created="onCreate"
                        :commandExecuted="commandExecuted">
                    </ejs-richtexteditor-ui>

                    <ejs-dialog
                        id="customTbarDialog"
                        ref="dialogObj"
                        :buttons="dlgButtons"
                        :header="header"
                        :overlayClick="dialogOverlay"
                        :visible="visible"
                        :showCloseIcon="showCloseIcon"
                        :isModal="modal"
                        :target="target"
                        width="45%"
                        :created="dialogCreate">
                    </ejs-dialog>

                    <div id="dialogContent" style="display:none">
                        <div id="rteSpecial_char" ref="rteSpecialCharEle">
                            <div class="char_block" title="^">^</div>
                            <div class="char_block" title="_">_</div>
                            <div class="char_block" title="`">`</div>
                            <div class="char_block" title="{">{</div>
                            <div class="char_block" title="|">|</div>
                            <div class="char_block" title="}">}</div>
                            <div class="char_block" title="~">~</div>
                            <div class="char_block" title="¡">¡</div>
                            <div class="char_block" title="¢">¢</div>
                            <div class="char_block" title="£">£</div>
                            <div class="char_block" title="¤">¤</div>
                            <div class="char_block" title="¥">¥</div>
                            <div class="char_block" title="₹">₹</div>
                            <div class="char_block" title="¦">¦</div>
                            <div class="char_block" title="§">§</div>
                            <div class="char_block" title="¨">¨</div>
                            <div class="char_block" title="©">©</div>
                            <div class="char_block" title="ª">ª</div>
                            <div class="char_block" title="«">«</div>
                            <div class="char_block" title="¬">¬</div>
                            <div class="char_block" title="®">®</div>
                            <div class="char_block" title="¯">¯</div>
                            <div class="char_block" title="°">°</div>
                            <div class="char_block" title="±">±</div>
                            <div class="char_block" title="²">²</div>
                            <div class="char_block" title="³">³</div>
                            <div class="char_block" title="´">´</div>
                            <div class="char_block" title="µ">µ</div>
                            <div class="char_block" title="¶">¶</div>
                            <div class="char_block" title="·">·</div>
                            <div class="char_block" title="¸">¸</div>
                            <div class="char_block" title="¹">¹</div>
                            <div class="char_block" title="º">º</div>
                            <div class="char_block" title="»">»</div>
                            <div class="char_block" title="¼">¼</div>
                            <div class="char_block" title="½">½</div>
                            <div class="char_block" title="¾">¾</div>
                            <div class="char_block" title="¿">¿</div>
                            <div class="char_block" title="À">À</div>
                            <div class="char_block" title="Á">Á</div>
                            <div class="char_block" title="Â">Â</div>
                            <div class="char_block" title="Ã">Ã</div>
                        </div>
                    </div>

                </div>
            </div>
        </div>

        <div id="action-description">
            <p>
                This sample shows how to add a custom <strong>Insert Special Characters</strong> command to the
                toolbar of the Rich Text Editor UI. The <code>&#937;</code> command opens a popup that lists
                special characters. Click a character and press <strong>Insert</strong> to insert it at the caret
                position through the public
                <code>commands().insertContent().content(content).apply()</code> API.
            </p>
        </div>

        <div id="description">
            <p>
                The Modern Rich Text Editor allows you to configure your own commands on its toolbar using the
                <code>toolbarSettings</code> property. The command can be plain text, icon, or an HTML
                template. You can also define the order and the group where the command should be included.
                Bind the action to the command by getting its instance.
            </p>
            <p>
                The custom <code>&#937;</code> button in this sample is wired to the public
                <code>insertContent</code> command through the command facade. When the user clicks
                <strong>Insert</strong> in the popup, the selected character is inserted through
                <code>commands().insertContent().content(content).apply()</code> instead of going through the
                editor's underlying core, so the sample demonstrates the public API end to end.
            </p>
            <p>
                The custom command is defined in the <code>toolbarSettings.items</code> collection with an
                <code>id</code>, a <code>tooltipText</code>, an <code>actionId</code> and an HTML
                <code>template</code>, and its click handler is bound to the element instance that is
                retrieved from the editor.
            </p>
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
import {
    RichTextEditorUIComponent,
    basicExtension,
    alignmentExtension,
    imageExtension,
    checklistExtension,
    tableExtension,
    backgroundColorExtension,
    fontColorExtension
} from '@syncfusion/ej2-vue-richtexteditor-ui';
import { DialogComponent } from '@syncfusion/ej2-vue-popups';

export default {
    components: {
        'ejs-richtexteditor-ui': RichTextEditorUIComponent,
        'ejs-dialog': DialogComponent
    },

    data() {
        return {
            extensions: [basicExtension, alignmentExtension, imageExtension, checklistExtension, tableExtension, backgroundColorExtension, fontColorExtension],
            range: null,
            saveSelection: null,
            customBtn: null,

            target: '#rteSection',

            header: 'Special Characters',
            visible: false,
            modal: true,
            showCloseIcon: false,

            value:
                '<p style="margin-right:10px">The "Insert Special Characters" command is configured as the last item of the toolbar. Click on the command to show the special characters list, and then choose the character to be inserted in the editor through the public insertContent command.</p>',

            dlgButtons: [
                {
                    click: () => this.onInsert(),
                    buttonModel: {
                        content: 'Insert',
                        isPrimary: true
                    }
                },
                {
                    click: () => this.dialogOverlay(),
                    buttonModel: {
                        content: 'Cancel'
                    }
                }
            ],

            toolbarSettings: {
                items: [
                    'Bold', 'Italic', 'Underline', '|',
                    'Formats', 'Alignment', '|',
                    'FontColor', 'BackgroundColor', '|',
                    'NumberFormatList', 'BulletFormatList', 'Checklist', '|',
                    'Link', 'Image', 'Table', '|',
                    {
                        id: 'custom_tbar',
                        tooltipText: 'Insert Special Characters',
                        actionId: 'insertSpecialCharacters',
                        template:
                            '<button class="e-tbar-btn e-btn" tabindex="-1" id="custom_tbar" style="width:100%">' +
                            '<div class="e-tbar-btn-text" style="font-weight:400">&#937;</div>' +
                            '</button>'
                    },
                    '|', 'Undo', 'Redo'
                ]
            }
        };
    },

    methods: {
        commandExecuted(args) {
            const editor = this.$refs.rteObj.ej2Instances;

            const customButton =
                editor.toolbarModule.element
                    .querySelector('#custom_tbar')
                    .parentElement;

            if (args.command === 'showSourceCode') {
                customButton.classList.add('e-overlay');
            } else if (args.command === 'hideSourceCode') {
                customButton.classList.remove('e-overlay');
            }
        },

        onCreate() {
            this.customBtn = document.getElementById('custom_tbar');

            const proxy = this;

            this.customBtn.onclick = function () {
                const editor = proxy.$refs.rteObj.ej2Instances;

                editor.focusIn();

                const selection = window.getSelection();

                if (selection && selection.rangeCount > 0) {
                    proxy.range = selection.getRangeAt(0);
                    proxy.saveSelection = proxy.range.cloneRange();
                }

                proxy.$refs.dialogObj.ej2Instances.content =
                    proxy.$refs.rteSpecialCharEle;

                proxy.$refs.dialogObj.ej2Instances.dataBind();

                proxy.$refs.dialogObj.show();
            };
        },

        dialogCreate() {
            const dialogCtn = this.$refs.rteSpecialCharEle;
            const proxy = this;

            dialogCtn.onclick = function (e) {
                const target = e.target;

                const activeEle =
                    proxy.$refs.dialogObj.$el.querySelector(
                        '.char_block.e-active'
                    );

                if (target.classList.contains('char_block')) {
                    target.classList.add('e-active');

                    if (activeEle) {
                        activeEle.classList.remove('e-active');
                    }
                }
            };
        },

        onInsert() {
            const activeEle =
                this.$refs.dialogObj.$el.querySelector(
                    '.char_block.e-active'
                );

            if (activeEle && this.saveSelection) {
                const editor =
                    this.$refs.rteObj.ej2Instances;

                editor.focusIn();

                const selection = window.getSelection();

                selection.removeAllRanges();
                selection.addRange(this.saveSelection);

                editor.commands()
                    .insertContent()
                    .content(activeEle.textContent || '')
                    .apply();
            }

            this.dialogOverlay();
        },

        dialogOverlay() {
            const activeEle =
                this.$refs.dialogObj.$el.querySelector(
                    '.char_block.e-active'
                );

            if (activeEle) {
                activeEle.classList.remove('e-active');
            }

            this.$refs.dialogObj.hide();
        }
    }
};
</script>

<style>
#rteSection {
    height: 500px;
}

#rteSpecial_char {
    padding: 15px 0;
}

#custom_tbar,
#custom_tbar div {
    cursor: pointer;
}

#custom_tbar div {
    font-size: 16px;
}

.char_block {
    width: 30px;
    height: 30px;
    line-height: 30px;
    margin: 0 5px 5px 0;
    text-align: center;
    vertical-align: middle;
    border: 1px solid #ddd;
    font-size: 20px;
    cursor: pointer;
    user-select: none;
    display: inline-block;
}

.char_block.e-active {
    outline: 1px solid #0d6efd;
    border-color: #0d6efd;
}
</style>