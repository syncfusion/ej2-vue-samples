<template>
  <div class="control-section">
    <div class="sample-container">
      <div class="default-section">
        <div id="tab-default"></div>
      </div>
    </div>
  </div>
</template>

<script>
import { Tab } from '@syncfusion/ej2-navigations';
import { RichTextEditorUI, basicExtension, alignmentExtension,backgroundColorExtension,fontColorExtension,imageExtension,subscriptExtension,superscriptExtension,tableExtension,sourceCodeExtension,checklistExtension } from '@syncfusion/ej2-vue-richtexteditor-ui';

export default {
  name: 'TabRteSample',

  data() {
    return {
      tabObj: null,
      editorObj: null
    };
  },

  mounted() {
    this.initializeTab();
  },

  beforeUnmount() {
    if (this.editorObj) {
      this.editorObj.destroy();
      this.editorObj = null;
    }

    if (this.tabObj) {
      this.tabObj.destroy();
      this.tabObj = null;
    }
  },

  methods: {
    initializeTab() {
      this.tabObj = new Tab({
        items: [
          {
            header: {
              text: 'Summary',
              iconCss: 'e-icons e-description'
            },
            content: '<div id="rte-container"></div>'
          },
          {
            header: {
              text: 'Remedies',
              iconCss: 'e-icons e-description'
            },
            content: '<div style="padding:16px">Remedies Content</div>'
          },
          {
            header: {
              text: 'Notes',
              iconCss: 'e-icons e-description'
            },
            content: '<div style="padding:16px">Notes Content</div>'
          }
        ],

        created: () => {
          this.initializeRTE();
        }
      });

      this.tabObj.appendTo('#tab-default');
    },

    initializeRTE() {
      if (this.editorObj) {
        return;
      }

      this.editorObj = new RichTextEditorUI({
        extensions: [basicExtension,alignmentExtension,backgroundColorExtension,fontColorExtension,imageExtension,subscriptExtension,superscriptExtension,tableExtension,sourceCodeExtension,checklistExtension],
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
        },
        placeholder: 'Type something'
      });

      this.editorObj.appendTo('#rte-container');
    }
  }
};
</script>
