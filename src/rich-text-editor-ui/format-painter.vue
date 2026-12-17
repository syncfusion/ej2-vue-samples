<template>
    <div>
        <div class="col-lg-9 control-section">
            <div class="content-wrapper">
                <ejs-richtexteditor-ui
                    ref="editor"
                    :key="editorKey"
                    :extensions="extensions"
                    :value="value"
                    :toolbarSettings="toolbarSettings"
                    :formatPainterSettings="formatPainterSettings">
                </ejs-richtexteditor-ui>
            </div>
        </div>

        <div class="col-lg-3 property-section">
            <div class="property-title">Properties</div>
            <div class="property-row"><label for="includeMarks">Include Marks</label><input id="includeMarks" v-model="includeMarks" type="text" class="e-input" placeholder="bold, italic, textStyle" /></div>
            <div class="property-row"><label for="includeBlocks">Include Blocks</label><input id="includeBlocks" v-model="includeBlocks" type="text" class="e-input" placeholder="heading, blockquote" /></div>
            <div class="property-row"><label for="includeAttributes">Include Attributes</label><input id="includeAttributes" v-model="includeAttributes" type="text" class="e-input" placeholder="textStyle:color, textStyle:fontSize" /></div>
            <div class="property-row"><label for="excludeMarks">Exclude Marks</label><input id="excludeMarks" v-model="excludeMarks" type="text" class="e-input" placeholder="underline, strikethrough" /></div>
            <div class="property-row"><label for="excludeBlocks">Exclude Blocks</label><input id="excludeBlocks" v-model="excludeBlocks" type="text" class="e-input" placeholder="blockquote" /></div>
            <div class="property-row"><label for="excludeAttributes">Exclude Attributes</label><input id="excludeAttributes" v-model="excludeAttributes" type="text" class="e-input" placeholder="textStyle:fontSize" /></div>
            <button id="applySettings" class="e-btn e-primary property-apply" type="button" @click="applySettings">Apply</button>
        </div>

        <div id="action-description">
            <p>
                This sample demonstrates the Format Painter feature of the
                Modern Rich Text Editor. Copy the formatting of a selection and
                apply it to other text in the editor, with the copy filtered by
                the include and exclude settings.
            </p>
        </div>

        <div id="description">
            <p>
                Select the text with the formatting you want to copy, then click
                the <code>FormatPainter</code> toolbar item. Click and drag over
                the text where you want to apply the copied format, and release
                the mouse button.
            </p>
            <p>
                The following settings are available in the
                <code>formatPainterSettings</code> property:
            </p>
            <ul>
                <li>
                    <code>include</code> - Limits what the Format Painter copies
                    and applies. Fill <code>Include Marks</code> and
                    <code>Include Blocks</code> with comma separated names, for
                    example <code>bold, italic</code> and <code>heading</code>.
                </li>
                <li>
                    <code>exclude</code> - Removes marks, blocks and attributes
                    from copying and applying. Fill <code>Exclude Marks</code>
                    and <code>Exclude Blocks</code> with comma separated names.
                </li>
                <li>
                    <code>attributes</code> - Fill the
                    <code>Include Attributes</code> or
                    <code>Exclude Attributes</code> text box with
                    <code>mark:attribute</code> pairs, for example
                    <code>textStyle:color</code>.
                </li>
            </ul>
            <p>
                The settings are read when the editor is created, so click
                <code>Apply</code> to re-create the editor with the new settings.
                The current content is kept.
            </p>
            <p>
                This sample uses the <code>basicExtension</code> for essential
                editing features and the <code>formatPainterExtension</code> to
                enable the Format Painter. It also uses the
                <code>alignmentExtension</code>, <code>indentOutdentExtension</code>,
                <code>checklistExtension</code>, <code>imageExtension</code>,
                <code>tableExtension</code>, <code>sourceCodeExtension</code>,
                <code>fontFamilyExtension</code>, <code>fontSizeExtension</code>,
                <code>fontColorExtension</code> and <code>backgroundColorExtension</code>
                for the toolbar items.
            </p>
        </div>
    </div>
</template>

<script>
import {
    RichTextEditorUIComponent,
    basicExtension,
    formatPainterExtension,
    alignmentExtension,
    indentOutdentExtension,
    checklistExtension,
    imageExtension,
    tableExtension,
    sourceCodeExtension,
    fontFamilyExtension,
    fontSizeExtension,
    fontColorExtension,
    backgroundColorExtension
} from '@syncfusion/ej2-vue-richtexteditor-ui';

import { FORMAT_PAINTER_CONTENT } from './format-painter-content';

const parseList = (value) => value
    .split(',')
    .map((item) => item.trim())
    .filter((item) => item.length > 0);

const parseAttributes = (value) => {
    const attributes = {};
    parseList(value).forEach((entry) => {
        const separator = entry.indexOf(':');
        if (separator > 0) {
            const name = entry.substring(0, separator).trim();
            attributes[name] = (attributes[name] || []).concat(entry.substring(separator + 1).trim());
        }
    });
    return attributes;
};

const buildFilter = (marks, blocks, attributes) => {
    const filter = {};
    const markList = parseList(marks);
    const blockList = parseList(blocks);
    const attributeMap = parseAttributes(attributes);
    if (markList.length > 0) {
        filter.marks = markList;
    }
    if (blockList.length > 0) {
        filter.blocks = blockList;
    }
    if (Object.keys(attributeMap).length > 0) {
        filter.attributes = attributeMap;
    }
    return filter;
};

export default {
    name: 'FormatPainter',

    components: {
        'ejs-richtexteditor-ui': RichTextEditorUIComponent
    },

    data() {
        return {
            extensions: [
                basicExtension, formatPainterExtension, alignmentExtension, indentOutdentExtension, checklistExtension,
                imageExtension, tableExtension, sourceCodeExtension, fontFamilyExtension, fontSizeExtension,
                fontColorExtension, backgroundColorExtension
            ],

            value: FORMAT_PAINTER_CONTENT,

            toolbarSettings: {
                items: [
                    'FormatPainter', '|', 'Undo', 'Redo', '|',
                    'Bold', 'Italic', 'Underline', 'Strikethrough', '|',
                    'Formats', 'Alignment', '|', 'Quote', 'BulletList', 'NumberedList', 'Checklist', '|',
                    'Indent', 'Outdent', '|', 'Link', 'Image', 'Table', '|', 'InlineCode', 'SourceCode', '|',
                    'FontName', 'FontSize', 'FontColor', 'BackgroundColor'
                ]
            },

            formatPainterSettings: {
                include: {},
                exclude: {}
            },

            includeMarks: '',
            includeBlocks: '',
            includeAttributes: '',
            excludeMarks: '',
            excludeBlocks: '',
            excludeAttributes: '',

            editorKey: 0
        };
    },

    methods: {
        applySettings() {
            this.value = this.$refs.editor.ej2Instances.getDocument();

            this.formatPainterSettings = {
                include: buildFilter(this.includeMarks, this.includeBlocks, this.includeAttributes),
                exclude: buildFilter(this.excludeMarks, this.excludeBlocks, this.excludeAttributes)
            };

            this.editorKey += 1;
        }
    }
};
</script>

<style>
.property-section {
    display: flex;
    flex-direction: column;
    padding: 16px 12px;
}
.property-title {
    font-size: 16px;
    font-weight: 600;
    margin-bottom: 16px;
}
.property-row {
    align-items: center;
    display: flex; gap: 12px;
    margin-bottom: 14px;
}
.property-row label {
    flex: 0 0 130px;
    font-size: 14px;
}
.property-row input {
    flex: 1; min-width: 0;
}
.property-apply {
    align-self: flex-start;
    margin-top: 8px;
}
</style>
