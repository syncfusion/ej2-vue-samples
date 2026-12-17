<template>
  <div class="col-lg-12 control-section default-ribbon-section">
    <div class="overflow-priority-ribbon-container">
      <div id="overflowPriorityRibbonContainer">
        <header class="title-bar" aria-label="Document header">
          <div class="title-left">
            <span class="app-badge" aria-label="Word">W</span>
            <div class="document-meta">
              <span class="doc-name">Document</span>
              <span class="save-status"><span class="save-dot"></span>Saved</span>
            </div>
          </div>
          <div class="title-actions">
            <button class="header-icon-button" type="button" aria-label="Comments" title="Comments" @click="updateContent('Comments')">
              <span class="action-icon comments-icon" aria-hidden="true"></span>
            </button>
            <button class="share-button" type="button" @click="updateContent('Share')">Share</button>
            <button class="profile-button" type="button" aria-label="Account" title="Account" @click="updateContent('Account')">
              <span class="profile-icon" aria-hidden="true"></span>
            </button>
          </div>
        </header>
        <div class="resize-title">
          <div class="resize-control">
            <span class="resize-label">Resize Ribbon</span>
            <ejs-slider id="overflowPrioritySlider" :min="350" :max="sliderMax" :value="sliderMax" :change="onChange"></ejs-slider>
          </div>
        </div>
        <ejs-ribbon id="overflowPriorityRibbon" ref="overflowPriorityRibbon" :tabs="tabs" :fileMenu="fileSettings" activeLayout="Simplified" cssClass="ribbon-overflow-priority">
        </ejs-ribbon>
        <div id="overflowPriorityRibbonPlaceHolder">
          <div class="content1"></div>
          <div class="content2"></div>
          <div class="content3"></div>
          <div class="content4"></div>
        </div>
        <div id="overflowPriorityPictureList">
          <ejs-listview :dataSource="pictureList" :showHeader="true" headerTitle="Insert Picture From" :select="listItem"></ejs-listview>
        </div>
      </div>
    </div>
    <div id="action-description">
      <p>This sample demonstrates the <code>overflowPriority</code> property of Ribbon items in Simplified layout, which determines the order in which items move to the overflow popup as the Ribbon becomes narrower.</p>
    </div>
    <div id="description">
      <p>The Ribbon supports two layouts: <code>Classic</code> and <code>Simplified</code>. In the Simplified layout, when a tab contains at least one group with <code>enableGroupOverflow</code> enabled, items can be assigned an <code>overflowPriority</code> value of type <code>RibbonOverflowPriority</code>. Items with higher priority move to the overflow popup first, while items with a <code>Critical</code> priority remain visible until only critical items are left.</p>
      <p>The available priority values are:</p>
      <ul>
        <li><b>Critical</b> - Remains visible until all other items have moved to the overflow popup.</li>
        <li><b>High</b> - Moves to the overflow popup after all <b>Medium</b> priority items.</li>
        <li><b>Medium</b> - Moves to the overflow popup after all <b>Low</b> priority items.</li>
        <li><b>Low</b> - Moves to the overflow popup after all <b>OverflowFirst</b> priority items.</li>
        <li><b>OverflowFirst</b> - Moves to the overflow popup first. This is the default value.</li>
      </ul>
      <p>Use the slider above to resize the Ribbon and observe how items move to the overflow popup based on their assigned priority.</p>
    </div>
  </div>
</template>

<script>
import { RibbonComponent, RibbonOverflowPriority, RibbonItemType, RibbonItemSize, ItemOrientation, DisplayMode, RibbonGroupButtonSelection, RibbonFileMenu, RibbonColorPicker, RibbonGallery } from '@syncfusion/ej2-vue-ribbon';
import { ListViewComponent } from '@syncfusion/ej2-vue-lists';
import { SliderComponent } from '@syncfusion/ej2-vue-inputs';
import { ToastUtility } from '@syncfusion/ej2-vue-notifications';

const priorityTooltip = (title, priority) => ({
  title,
  content: 'overflowPriority: ' + priority
});

export default {
  name: 'OverflowPriority',
  components: {
    'ejs-ribbon': RibbonComponent,
    'ejs-listview': ListViewComponent,
    'ejs-slider': SliderComponent
  },
  provide: {
    ribbon: [RibbonFileMenu, RibbonColorPicker, RibbonGallery]
  },
  data: function () {
    return {
      sliderMax: 500,
      pasteEnabled: false,
      pictureList: ['This Device', 'Stock Images', 'Online Images'],
      fileSettings: {
        visible: true,
        menuItems: [
          { text: 'New', iconCss: 'e-icons e-file-new' },
          { text: 'Open', iconCss: 'e-icons e-folder-open' },
          { text: 'Rename', iconCss: 'e-icons e-rename' },
          {
            text: 'Save as',
            iconCss: 'e-icons e-save',
            items: [
              { text: 'Microsoft Word (.docx)', iconCss: 'e-icons e-export-word-1', id: 'word' },
              { text: 'Microsoft Word 97-2003(.doc)', iconCss: 'e-icons e-export-word-1', id: 'word97' },
              { text: 'Download as PDF', iconCss: 'e-icons e-export-pdf', id: 'pdf' }
            ]
          }
        ],
        select: (args) => {
          if (args.item.id === 'word' || args.item.id === 'word97' || args.item.id === 'pdf') {
            this.updateContent('File -> Save as -> ' + args.item.text);
          } else {
            this.updateContent('File -> ' + args.item.text);
          }
        }
      },
      tabs: [{
        header: 'Home',
        groups: [{
          id: 'history',
          header: 'Undo',
          groupIconCss: 'e-icons e-undo',
          isCollapsible: false,
          enableGroupOverflow: false,
          overflowHeader: 'Undo',
          collections: [{
            items: [{
              type: RibbonItemType.Button,
              id: 'undo-classic',
              allowedSizes: RibbonItemSize.Small,
              displayOptions: DisplayMode.Classic,
              overflowPriority: RibbonOverflowPriority.Critical,
              ribbonTooltipSettings: priorityTooltip('Undo', 'Critical'),
              buttonSettings: {
                content: 'Undo',
                iconCss: 'e-icons e-undo',
                clicked: () => { this.updateContent('Undo'); }
              }
            }, {
              type: RibbonItemType.SplitButton,
              id: 'undo-simplified',
              displayOptions: DisplayMode.Simplified | DisplayMode.Overflow,
              overflowPriority: RibbonOverflowPriority.Critical,
              ribbonTooltipSettings: priorityTooltip('Undo', 'Critical'),
              splitButtonSettings: {
                content: 'Undo',
                iconCss: 'e-icons e-undo',
                items: [{ text: 'Undo', iconCss: 'e-icons e-undo' }, { text: 'Redo', iconCss: 'e-icons e-redo' }],
                select: (args) => { this.updateContent(args.item.text); },
                click: () => { this.updateContent('Undo'); }
              }
            }, {
              type: RibbonItemType.Button,
              id: 'redo-classic',
              allowedSizes: RibbonItemSize.Small,
              displayOptions: DisplayMode.Classic,
              overflowPriority: RibbonOverflowPriority.Critical,
              ribbonTooltipSettings: priorityTooltip('Redo', 'Critical'),
              buttonSettings: {
                content: 'Redo',
                iconCss: 'e-icons e-redo',
                clicked: () => { this.updateContent('Redo'); }
              }
            }]
          }]
        }, {
          id: 'clipboard',
          header: 'Clipboard',
          groupIconCss: 'e-icons e-paste',
          isCollapsible: false,
          enableGroupOverflow: true,
          overflowHeader: 'Clipboard',
          collections: [{
            items: [{
              type: RibbonItemType.SplitButton,
              allowedSizes: RibbonItemSize.Large,
              disabled: true,
              id: 'pastebtn',
              overflowPriority: RibbonOverflowPriority.Low,
              ribbonTooltipSettings: priorityTooltip('Paste', 'Low'),
              splitButtonSettings: {
                content: 'Paste',
                iconCss: 'e-icons e-paste',
                items: [{ text: 'Keep Source Format' }, { text: 'Merge Format' }, { text: 'Keep Text Only' }],
                select: (args) => { this.updateContent('Paste -> ' + args.item.text); },
                click: () => { this.updateContent('Paste'); }
              }
            }]
          }, {
            items: [{
              type: RibbonItemType.Button,
              allowedSizes: RibbonItemSize.Small | RibbonItemSize.Medium,
              overflowPriority: RibbonOverflowPriority.Critical,
              ribbonTooltipSettings: priorityTooltip('Cut', 'Critical'),
              buttonSettings: {
                content: 'Cut',
                iconCss: 'e-icons e-cut',
                clicked: () => { this.updateContent('Cut'); this.enablePaste(); }
              }
            }, {
              type: RibbonItemType.Button,
              allowedSizes: RibbonItemSize.Small | RibbonItemSize.Medium,
              overflowPriority: RibbonOverflowPriority.Medium,
              ribbonTooltipSettings: priorityTooltip('Copy', 'Medium'),
              buttonSettings: {
                content: 'Copy',
                iconCss: 'e-icons e-copy',
                clicked: () => { this.updateContent('Copy'); this.enablePaste(); }
              }
            }, {
              type: RibbonItemType.Button,
              allowedSizes: RibbonItemSize.Small | RibbonItemSize.Medium,
              overflowPriority: RibbonOverflowPriority.OverflowFirst,
              ribbonTooltipSettings: priorityTooltip('Format Painter', 'OverflowFirst'),
              buttonSettings: {
                content: 'Format Painter',
                iconCss: 'e-icons e-format-painter',
                clicked: () => { this.updateContent('Format Painter'); }
              }
            }]
          }]
        }, {
          id: 'font',
          header: 'Font',
          orientation: ItemOrientation.Row,
          groupIconCss: 'e-icons e-bold',
          isCollapsible: true,
          enableGroupOverflow: true,
          overflowHeader: 'More Font Options',
          cssClass: 'font-group',
          collections: [{
            items: [{
              type: RibbonItemType.ComboBox,
              overflowPriority: RibbonOverflowPriority.Low,
              ribbonTooltipSettings: priorityTooltip('Font Style', 'Low'),
              comboBoxSettings: {
                dataSource: ['Algerian', 'Arial', 'Calibri', 'Cambria', 'Cambria Math', 'Candara', 'Courier New', 'Georgia', 'Impact', 'Segoe Print', 'Segoe Script', 'Segoe UI', 'Symbol', 'Times New Roman', 'Verdana', 'Windings'],
                label: 'Font Style',
                index: 2,
                allowFiltering: true,
                width: '115px',
                popupWidth: '150px',
                change: (args) => {
                  if (args.itemData) { this.updateContent('Font Style -> ' + args.itemData.text); }
                }
              }
            }, {
              type: RibbonItemType.ComboBox,
              overflowPriority: RibbonOverflowPriority.Medium,
              ribbonTooltipSettings: priorityTooltip('Font Size', 'Medium'),
              comboBoxSettings: {
                dataSource: ['8', '9', '10', '11', '12', '14', '16', '18', '20', '22', '24', '26', '28', '36', '48', '72', '96'],
                label: 'Font Size',
                index: 4,
                width: '65px',
                popupWidth: '85px',
                allowFiltering: true,
                change: (args) => {
                  if (args.itemData) { this.updateContent('Font Size -> ' + args.itemData.text); }
                }
              }
            }, {
              type: RibbonItemType.Button,
              allowedSizes: RibbonItemSize.Small,
              displayOptions: DisplayMode.Classic | DisplayMode.Overflow,
              overflowPriority: RibbonOverflowPriority.Medium,
              ribbonTooltipSettings: priorityTooltip('Grow Font', 'Medium'),
              buttonSettings: {
                content: 'Grow Font',
                iconCss: 'e-icons e-arrow-up',
                clicked: () => { this.updateContent('Grow Font'); }
              }
            }, {
              type: RibbonItemType.Button,
              allowedSizes: RibbonItemSize.Small,
              displayOptions: DisplayMode.Classic | DisplayMode.Overflow,
              overflowPriority: RibbonOverflowPriority.Medium,
              ribbonTooltipSettings: priorityTooltip('Shrink Font', 'Medium'),
              buttonSettings: {
                content: 'Shrink Font',
                iconCss: 'e-icons e-arrow-down',
                clicked: () => { this.updateContent('Shrink Font'); }
              }
            }, {
              type: RibbonItemType.Button,
              allowedSizes: RibbonItemSize.Small,
              displayOptions: DisplayMode.Classic | DisplayMode.Overflow,
              overflowPriority: RibbonOverflowPriority.Low,
              ribbonTooltipSettings: priorityTooltip('Clear All Formatting', 'Low'),
              buttonSettings: {
                content: 'Clear All Formatting',
                iconCss: 'e-icons e-clear-format',
                clicked: () => { this.updateContent('Clear All Formatting'); }
              }
            }]
          }, {
            items: [{
              type: RibbonItemType.Button,
              allowedSizes: RibbonItemSize.Small,
              overflowPriority: RibbonOverflowPriority.Critical,
              ribbonTooltipSettings: priorityTooltip('Bold', 'Critical'),
              buttonSettings: {
                content: 'Bold',
                iconCss: 'e-icons e-bold',
                isToggle: true,
                clicked: () => { this.updateContent('Bold'); }
              }
            }, {
              type: RibbonItemType.Button,
              allowedSizes: RibbonItemSize.Small,
              overflowPriority: RibbonOverflowPriority.Critical,
              ribbonTooltipSettings: priorityTooltip('Italic', 'Critical'),
              buttonSettings: {
                content: 'Italic',
                iconCss: 'e-icons e-italic',
                isToggle: true,
                clicked: () => { this.updateContent('Italic'); }
              }
            }, {
              type: RibbonItemType.Button,
              allowedSizes: RibbonItemSize.Small,
              overflowPriority: RibbonOverflowPriority.Critical,
              ribbonTooltipSettings: priorityTooltip('Underline', 'Critical'),
              buttonSettings: {
                content: 'Underline',
                iconCss: 'e-icons e-underline',
                isToggle: true,
                clicked: () => { this.updateContent('Underline'); }
              }
            }, {
              type: RibbonItemType.Button,
              allowedSizes: RibbonItemSize.Small,
              displayOptions: DisplayMode.Classic | DisplayMode.Overflow,
              overflowPriority: RibbonOverflowPriority.OverflowFirst,
              ribbonTooltipSettings: priorityTooltip('Strikethrough', 'OverflowFirst'),
              buttonSettings: {
                content: 'Strikethrough',
                iconCss: 'e-icons e-strikethrough',
                isToggle: true,
                clicked: () => { this.updateContent('Strikethrough'); }
              }
            }, {
              type: RibbonItemType.Button,
              allowedSizes: RibbonItemSize.Small,
              displayOptions: DisplayMode.Classic | DisplayMode.Overflow,
              overflowPriority: RibbonOverflowPriority.OverflowFirst,
              ribbonTooltipSettings: priorityTooltip('Subscript', 'OverflowFirst'),
              buttonSettings: {
                content: 'Subscript',
                iconCss: 'e-icons e-subscript',
                isToggle: true,
                clicked: () => { this.updateContent('Subscript'); }
              }
            }, {
              type: RibbonItemType.Button,
              allowedSizes: RibbonItemSize.Small,
              displayOptions: DisplayMode.Classic | DisplayMode.Overflow,
              overflowPriority: RibbonOverflowPriority.OverflowFirst,
              ribbonTooltipSettings: priorityTooltip('Superscript', 'OverflowFirst'),
              buttonSettings: {
                content: 'Superscript',
                iconCss: 'e-icons e-superscript',
                isToggle: true,
                clicked: () => { this.updateContent('Superscript'); }
              }
            }, {
              type: RibbonItemType.DropDown,
              allowedSizes: RibbonItemSize.Small,
              displayOptions: DisplayMode.Classic | DisplayMode.Overflow,
              overflowPriority: RibbonOverflowPriority.OverflowFirst,
              ribbonTooltipSettings: priorityTooltip('Change Case', 'OverflowFirst'),
              dropDownSettings: {
                content: 'Change Case',
                iconCss: 'e-icons e-change-case',
                items: [{ text: 'Sentence case' }, { text: 'lowercase' }, { text: 'UPPERCASE' }, { text: 'Capitalize Each Word' }, { text: 'tOGGLE cASE' }],
                select: (args) => { this.updateContent('Change Case -> ' + args.item.text); }
              }
            }, {
              type: RibbonItemType.ColorPicker,
              allowedSizes: RibbonItemSize.Small,
              overflowPriority: RibbonOverflowPriority.Medium,
              ribbonTooltipSettings: priorityTooltip('Text Highlight Color', 'Medium'),
              colorPickerSettings: {
                label: 'Text Highlight Color',
                value: '#ffff00',
                change: (args) => { this.updateContent(args.currentValue.hex + ' highlight color'); }
              }
            }]
          }]
        }, {
          id: 'paragraph',
          header: 'Paragraph',
          orientation: ItemOrientation.Row,
          enableGroupOverflow: true,
          isCollapsible: true,
          overflowHeader: 'More Paragraph Options',
          groupIconCss: 'e-icons e-align-center',
          collections: [{
            items: [{
              type: RibbonItemType.SplitButton,
              allowedSizes: RibbonItemSize.Small,
              overflowPriority: RibbonOverflowPriority.High,
              ribbonTooltipSettings: priorityTooltip('Bullets', 'High'),
              splitButtonSettings: {
                content: 'Bullets',
                iconCss: 'e-icons e-list-unordered',
                items: [{ text: 'Bullets' }, { text: 'Change List Level' }, { text: 'None' }],
                select: (args) => { this.updateContent('Bullets -> ' + args.item.text); },
                click: () => { this.updateContent('Bullets'); }
              }
            }, {
              type: RibbonItemType.SplitButton,
              allowedSizes: RibbonItemSize.Small,
              overflowPriority: RibbonOverflowPriority.High,
              ribbonTooltipSettings: priorityTooltip('Numbering', 'High'),
              splitButtonSettings: {
                content: 'Numbering',
                iconCss: 'e-icons e-list-ordered',
                items: [{ text: 'Numbering' }, { text: 'Change List Level' }, { text: 'None' }],
                select: (args) => { this.updateContent('Numbering -> ' + args.item.text); },
                click: () => { this.updateContent('Numbering'); }
              }
            }, {
              type: RibbonItemType.Button,
              allowedSizes: RibbonItemSize.Small,
              displayOptions: DisplayMode.Classic | DisplayMode.Overflow,
              overflowPriority: RibbonOverflowPriority.Medium,
              ribbonTooltipSettings: priorityTooltip('Multilevel List', 'Medium'),
              buttonSettings: {
                content: 'Multilevel List',
                iconCss: 'e-icons e-number-formatting',
                clicked: () => { this.updateContent('Multilevel List'); }
              }
            }, {
              type: RibbonItemType.Button,
              allowedSizes: RibbonItemSize.Small,
              displayOptions: DisplayMode.Classic | DisplayMode.Overflow,
              overflowPriority: RibbonOverflowPriority.Medium,
              ribbonTooltipSettings: priorityTooltip('Checklist', 'Medium'),
              buttonSettings: {
                content: 'Checklist',
                iconCss: 'e-icons e-checklist',
                clicked: () => { this.updateContent('Checklist'); }
              }
            }, {
              type: RibbonItemType.Button,
              allowedSizes: RibbonItemSize.Small,
              overflowPriority: RibbonOverflowPriority.Medium,
              ribbonTooltipSettings: priorityTooltip('Decrease Indent', 'Medium'),
              buttonSettings: {
                iconCss: 'e-icons e-decrease-indent',
                content: 'Decrease Indent',
                clicked: () => { this.updateContent('Decrease Indent'); }
              }
            }, {
              type: RibbonItemType.Button,
              allowedSizes: RibbonItemSize.Small,
              overflowPriority: RibbonOverflowPriority.High,
              ribbonTooltipSettings: priorityTooltip('Increase Indent', 'High'),
              buttonSettings: {
                iconCss: 'e-icons e-increase-indent',
                content: 'Increase Indent',
                clicked: () => { this.updateContent('Increase Indent'); }
              }
            }, {
              type: RibbonItemType.Button,
              allowedSizes: RibbonItemSize.Small,
              overflowPriority: RibbonOverflowPriority.OverflowFirst,
              ribbonTooltipSettings: priorityTooltip('Paragraph Mark', 'OverflowFirst'),
              buttonSettings: {
                iconCss: 'e-icons e-paragraph',
                content: 'Show/Hide ¶',
                clicked: () => { this.updateContent('Paragraph Mark'); }
              }
            }, {
              type: RibbonItemType.ColorPicker,
              allowedSizes: RibbonItemSize.Small,
              overflowPriority: RibbonOverflowPriority.High,
              ribbonTooltipSettings: priorityTooltip('Paragraph Shading', 'High'),
              colorPickerSettings: {
                label: 'Paragraph Shading',
                value: '#00b0f0',
                change: (args) => { this.updateContent(args.currentValue.hex + ' paragraph shading'); }
              }
            }, {
              type: RibbonItemType.Button,
              allowedSizes: RibbonItemSize.Small,
              displayOptions: DisplayMode.Overflow,
              overflowPriority: RibbonOverflowPriority.OverflowFirst,
              ribbonTooltipSettings: priorityTooltip('Paragraph Options', 'OverflowFirst'),
              buttonSettings: {
                content: 'Paragraph Options',
                iconCss: 'e-icons e-paragraph',
                clicked: () => { this.updateContent('Paragraph Options'); }
              }
            }]
          }, {
            items: [{
              type: RibbonItemType.GroupButton,
              allowedSizes: RibbonItemSize.Small,
              overflowPriority: RibbonOverflowPriority.Critical,
              ribbonTooltipSettings: priorityTooltip('Alignment', 'Critical'),
              groupButtonSettings: {
                selection: RibbonGroupButtonSelection.Single,
                header: 'Alignment',
                items: [
                  { iconCss: 'e-icons e-align-left', content: 'Align Left', ribbonTooltipSettings: priorityTooltip('Align Left', 'Critical'), selected: true, click: () => { this.updateContent('Align Left'); } },
                  { iconCss: 'e-icons e-align-center', content: 'Align Center', ribbonTooltipSettings: priorityTooltip('Align Center', 'Critical'), click: () => { this.updateContent('Align Center'); } },
                  { iconCss: 'e-icons e-align-right', content: 'Align Right', ribbonTooltipSettings: priorityTooltip('Align Right', 'Critical'), click: () => { this.updateContent('Align Right'); } },
                  { iconCss: 'e-icons e-justify', content: 'Justify', ribbonTooltipSettings: priorityTooltip('Justify', 'Critical'), click: () => { this.updateContent('Justify'); } }
                ]
              }
            }, {
              type: RibbonItemType.DropDown,
              allowedSizes: RibbonItemSize.Small,
              displayOptions: DisplayMode.Classic | DisplayMode.Overflow,
              overflowPriority: RibbonOverflowPriority.Medium,
              ribbonTooltipSettings: priorityTooltip('Line Spacing', 'Medium'),
              dropDownSettings: {
                content: 'Line Spacing',
                iconCss: 'e-icons e-line-spacing',
                items: [{ text: '1.0' }, { text: '1.15' }, { text: '1.5' }, { text: '2.0' }, { text: '2.5' }, { text: '3.0' }],
                select: (args) => { this.updateContent('Line Spacing -> ' + args.item.text); }
              }
            }, {
              type: RibbonItemType.Button,
              allowedSizes: RibbonItemSize.Small,
              displayOptions: DisplayMode.Classic | DisplayMode.Overflow,
              overflowPriority: RibbonOverflowPriority.Low,
              ribbonTooltipSettings: priorityTooltip('Left-to-Right Text Direction', 'Low'),
              buttonSettings: {
                content: 'Left-to-Right Text Direction',
                iconCss: 'e-icons e-increase-indent',
                clicked: () => { this.updateContent('Left-to-Right Text Direction'); }
              }
            }, {
              type: RibbonItemType.Button,
              allowedSizes: RibbonItemSize.Small,
              displayOptions: DisplayMode.Classic | DisplayMode.Overflow,
              overflowPriority: RibbonOverflowPriority.Low,
              ribbonTooltipSettings: priorityTooltip('Right-to-Left Text Direction', 'Low'),
              buttonSettings: {
                content: 'Right-to-Left Text Direction',
                iconCss: 'e-icons e-increase-indent-rtl',
                clicked: () => { this.updateContent('Right-to-Left Text Direction'); }
              }
            }, {
              type: RibbonItemType.DropDown,
              allowedSizes: RibbonItemSize.Small,
              displayOptions: DisplayMode.Classic | DisplayMode.Overflow,
              overflowPriority: RibbonOverflowPriority.Medium,
              ribbonTooltipSettings: priorityTooltip('Special Indent', 'Medium'),
              dropDownSettings: {
                content: 'Special Indent',
                iconCss: 'e-icons e-increase-indent',
                items: [{ text: 'None' }, { text: 'First Line' }, { text: 'Hanging' }],
                select: (args) => { this.updateContent('Special Indent -> ' + args.item.text); }
              }
            }, {
              type: RibbonItemType.SplitButton,
              allowedSizes: RibbonItemSize.Small,
              displayOptions: DisplayMode.Classic | DisplayMode.Overflow,
              overflowPriority: RibbonOverflowPriority.High,
              ribbonTooltipSettings: priorityTooltip('Borders', 'High'),
              splitButtonSettings: {
                content: 'Borders',
                iconCss: 'e-icons e-border-all',
                items: [{ text: 'Bottom Border' }, { text: 'Top Border' }, { text: 'Left Border' }, { text: 'Right Border' }, { text: 'No Border' }, { text: 'All Borders' }],
                select: (args) => { this.updateContent('Borders -> ' + args.item.text); },
                click: () => { this.updateContent('Borders'); }
              }
            }]
          }]
        }, {
          id: 'styles',
          header: 'Styles',
          keyTip: 'L',
          groupIconCss: 'e-icons e-style',
          enableGroupOverflow: false,
          overflowHeader: 'Styles',
          orientation: ItemOrientation.Row,
          collections: [{
            items: [{
              type: RibbonItemType.Gallery,
              id: 'overflowPriorityStyleGallery',
              overflowPriority: RibbonOverflowPriority.High,
              ribbonTooltipSettings: priorityTooltip('Styles', 'High'),
              gallerySettings: {
                groups: [{
                  header: 'Styles',
                  items: [
                    { content: 'Normal' },
                    { content: 'No Spacing' },
                    { content: 'Heading 1' },
                    { content: 'Heading 2' },
                    { content: 'Heading 3' },
                    { content: 'Title' },
                    { content: 'Subtitle' },
                    { content: 'Quote' }
                  ]
                }],
                itemCount: 3,
                popupWidth: '260px',
                popupHeight: '224px',
                select: (args) => { this.updateContent('Style -> ' + args.currentItem.content); }
              }
            }]
          }]
        }, {
          id: 'editing',
          header: 'Editing',
          groupIconCss: 'e-icons e-edit',
          orientation: ItemOrientation.Column,
          collections: [{
            items: [{
              type: RibbonItemType.DropDown,
              allowedSizes: RibbonItemSize.Medium,
              displayOptions: DisplayMode.Simplified | DisplayMode.Overflow,
              overflowPriority: RibbonOverflowPriority.Critical,
              ribbonTooltipSettings: priorityTooltip('Find', 'Critical'),
              dropDownSettings: {
                content: 'Find',
                iconCss: 'e-icons e-search',
                items: [
                  { text: 'Find', iconCss: 'e-icons e-search' },
                  { text: 'Replace', iconCss: 'e-icons e-replace' },
                  { text: 'Select', iconCss: 'e-icons e-mouse-pointer' }
                ],
                select: (args) => { this.updateContent(args.item.text); }
              }
            }]
          }, {
            items: [{
              type: RibbonItemType.SplitButton,
              allowedSizes: RibbonItemSize.Medium,
              displayOptions: DisplayMode.Classic,
              overflowPriority: RibbonOverflowPriority.Critical,
              ribbonTooltipSettings: priorityTooltip('Find', 'Critical'),
              splitButtonSettings: {
                content: 'Find',
                iconCss: 'e-icons e-search',
                items: [{ text: 'Find', iconCss: 'e-icons e-search' }, { text: 'Advanced Find', iconCss: 'e-icons e-search' }, { text: 'Go to', iconCss: 'e-icons e-arrow-right' }],
                select: (args) => { this.updateContent('Find -> ' + args.item.text); },
                click: () => { this.updateContent('Find'); }
              }
            }, {
              type: RibbonItemType.Button,
              allowedSizes: RibbonItemSize.Medium,
              displayOptions: DisplayMode.Classic,
              overflowPriority: RibbonOverflowPriority.Medium,
              ribbonTooltipSettings: priorityTooltip('Replace', 'Medium'),
              buttonSettings: {
                content: 'Replace',
                iconCss: 'e-icons e-replace',
                clicked: () => { this.updateContent('Replace'); }
              }
            }, {
              type: RibbonItemType.SplitButton,
              allowedSizes: RibbonItemSize.Medium,
              displayOptions: DisplayMode.Classic,
              overflowPriority: RibbonOverflowPriority.Low,
              ribbonTooltipSettings: priorityTooltip('Select', 'Low'),
              splitButtonSettings: {
                content: 'Select',
                iconCss: 'e-icons e-mouse-pointer',
                items: [{ text: 'Select All' }, { text: 'Select Objects' }],
                select: (args) => { this.updateContent('Select -> ' + args.item.text); },
                click: () => { this.updateContent('Select'); }
              }
            }]
          }]
        }, {
          header: 'Voice',
          isCollapsible: false,
          groupIconCss: 'e-icons e-microphone',
          collections: [{
            items: [{
              type: RibbonItemType.SplitButton,
              allowedSizes: RibbonItemSize.Large,
              overflowPriority: RibbonOverflowPriority.Medium,
              ribbonTooltipSettings: priorityTooltip('Dictate', 'Medium'),
              splitButtonSettings: {
                content: 'Dictate',
                iconCss: 'e-icons e-microphone',
                items: [{ text: 'Chinese' }, { text: 'English' }, { text: 'German' }, { text: 'French' }],
                select: (args) => { this.updateContent('Dictate -> ' + args.item.text); },
                click: () => { this.updateContent('Dictate'); }
              }
            }]
          }]
        }, {
          header: 'Proofing',
          isCollapsible: false,
          groupIconCss: 'e-icons e-edit',
          enableGroupOverflow: false,
          overflowHeader: 'Proofing',
          collections: [{
            items: [{
              type: RibbonItemType.Button,
              allowedSizes: RibbonItemSize.Large,
              overflowPriority: RibbonOverflowPriority.OverflowFirst,
              ribbonTooltipSettings: priorityTooltip('Editor', 'OverflowFirst'),
              buttonSettings: {
                content: 'Editor',
                iconCss: 'e-icons e-edit',
                clicked: () => { this.updateContent('Editor'); }
              }
            }]
          }]
        }, {
          header: 'Add-ins',
          isCollapsible: false,
          groupIconCss: 'e-icons e-grid-view',
          enableGroupOverflow: false,
          overflowHeader: 'Add-ins',
          collections: [{
            items: [{
              type: RibbonItemType.DropDown,
              allowedSizes: RibbonItemSize.Large,
              overflowPriority: RibbonOverflowPriority.OverflowFirst,
              ribbonTooltipSettings: priorityTooltip('Add-ins', 'OverflowFirst'),
              dropDownSettings: {
                content: 'Add-ins',
                iconCss: 'e-icons e-grid-view',
                items: [{ text: 'Get Add-ins' }, { text: 'My Add-ins' }],
                select: (args) => { this.updateContent('Add-ins -> ' + args.item.text); }
              }
            }]
          }]
        }]
      }, {
        header: 'Insert',
        groups: [{
          header: 'Tables',
          isCollapsible: false,
          collections: [{
            items: [{
              type: RibbonItemType.DropDown,
              allowedSizes: RibbonItemSize.Large,
              overflowPriority: RibbonOverflowPriority.Critical,
              ribbonTooltipSettings: priorityTooltip('Table', 'Critical'),
              dropDownSettings: {
                content: 'Table',
                iconCss: 'e-icons e-table',
                items: [{ text: 'Insert Table' }, { text: 'Draw Table' }, { text: 'Convert Table' }, { text: 'Excel SpreadSheet' }],
                select: (args) => { this.updateContent('Table -> ' + args.item.text); }
              }
            }]
          }]
        }, {
          id: 'illustration',
          header: 'Illustrations',
          showLauncherIcon: true,
          orientation: ItemOrientation.Row,
          enableGroupOverflow: true,
          overflowHeader: 'Illustrations',
          groupIconCss: 'e-icons e-image',
          collections: [{
            items: [{
              type: RibbonItemType.DropDown,
              id: 'overflowPriorityPictureddl',
              overflowPriority: RibbonOverflowPriority.Critical,
              ribbonTooltipSettings: priorityTooltip('Pictures', 'Critical'),
              dropDownSettings: {
                content: 'Pictures',
                iconCss: 'e-icons e-image',
                target: '#overflowPriorityPictureList'
              }
            }, {
              type: RibbonItemType.DropDown,
              overflowPriority: RibbonOverflowPriority.High,
              ribbonTooltipSettings: priorityTooltip('Shapes', 'High'),
              dropDownSettings: {
                iconCss: 'e-icons e-shapes',
                content: 'Shapes',
                items: [{ text: 'Lines' }, { text: 'Rectangles' }, { text: 'Basic Arrows' }, { text: 'Basic Shapes' }, { text: 'FlowChart' }],
                select: (args) => { this.updateContent('Shapes -> ' + args.item.text); }
              }
            }, {
              type: RibbonItemType.Button,
              overflowPriority: RibbonOverflowPriority.High,
              ribbonTooltipSettings: priorityTooltip('3D Models', 'High'),
              buttonSettings: { content: '3D Models', iconCss: 'e-icons e-image', clicked: () => { this.updateContent('3D Models'); } }
            }, {
              type: RibbonItemType.Button,
              overflowPriority: RibbonOverflowPriority.Medium,
              ribbonTooltipSettings: priorityTooltip('SmartArt', 'Medium'),
              buttonSettings: { content: 'SmartArt', iconCss: 'e-icons e-insert-hierarchy-charts', clicked: () => { this.updateContent('SmartArt'); } }
            }, {
              type: RibbonItemType.Button,
              overflowPriority: RibbonOverflowPriority.Low,
              ribbonTooltipSettings: priorityTooltip('Chart', 'Low'),
              buttonSettings: { content: 'Chart', iconCss: 'e-icons e-chart', clicked: () => { this.updateContent('Chart'); } }
            }, {
              type: RibbonItemType.Button,
              overflowPriority: RibbonOverflowPriority.OverflowFirst,
              ribbonTooltipSettings: priorityTooltip('Screenshot', 'OverflowFirst'),
              buttonSettings: { content: 'Screenshot', iconCss: 'e-icons e-full-screen', clicked: () => { this.updateContent('Screenshot'); } }
            }]
          }]
        }, {
          id: 'header_footer',
          header: 'Header & Footer',
          showLauncherIcon: true,
          orientation: ItemOrientation.Column,
          groupIconCss: 'e-icons e-table',
          collections: [{
            items: [{
              type: RibbonItemType.DropDown,
              overflowPriority: RibbonOverflowPriority.High,
              ribbonTooltipSettings: priorityTooltip('Header', 'High'),
              dropDownSettings: {
                content: 'Header',
                iconCss: 'e-icons e-header',
                items: [{ text: 'Insert Header' }, { text: 'Edit Header' }, { text: 'Remove Header' }],
                select: (args) => { this.updateContent('Header -> ' + args.item.text); }
              }
            }, {
              type: RibbonItemType.DropDown,
              overflowPriority: RibbonOverflowPriority.Medium,
              ribbonTooltipSettings: priorityTooltip('Footer', 'Medium'),
              dropDownSettings: {
                content: 'Footer',
                iconCss: 'e-icons e-footer',
                items: [{ text: 'Insert Footer' }, { text: 'Edit Footer' }, { text: 'Remove Footer' }],
                select: (args) => { this.updateContent('Footer -> ' + args.item.text); }
              }
            }, {
              type: RibbonItemType.DropDown,
              overflowPriority: RibbonOverflowPriority.Critical,
              ribbonTooltipSettings: priorityTooltip('Page Number', 'Critical'),
              dropDownSettings: {
                content: 'Page Number',
                iconCss: 'e-icons e-page-numbering',
                items: [{ text: 'Insert Top of page' }, { text: 'Insert Bottom of page' }, { text: 'Format Page Number' }, { text: 'Remove Page Number' }],
                select: (args) => { this.updateContent('Page Number -> ' + args.item.text); }
              }
            }]
          }]
        }, {
          header: 'Comments',
          isCollapsible: false,
          collections: [{
            items: [{
              type: RibbonItemType.Button,
              allowedSizes: RibbonItemSize.Large,
              overflowPriority: RibbonOverflowPriority.High,
              ribbonTooltipSettings: priorityTooltip('New Comment', 'High'),
              buttonSettings: {
                iconCss: 'e-icons e-comment-add',
                content: 'New Comment',
                clicked: () => { this.updateContent('New Comment'); }
              }
            }]
          }]
        }, {
          header: 'Links',
          groupIconCss: 'e-icons e-link',
          isCollapsible: false,
          collections: [{
            items: [{
              type: RibbonItemType.DropDown,
              allowedSizes: RibbonItemSize.Large,
              overflowPriority: RibbonOverflowPriority.Low,
              ribbonTooltipSettings: priorityTooltip('Link', 'Low'),
              dropDownSettings: {
                content: 'Link',
                iconCss: 'e-icons e-link',
                items: [{ text: 'Insert Link', iconCss: 'e-icons e-link' }, { text: 'Recent Links', iconCss: 'e-icons e-clock' }, { text: 'Bookmarks', iconCss: 'e-icons e-bookmark' }],
                select: (args) => { this.updateContent('Link -> ' + args.item.text); }
              }
            }]
          }]
        }]
      }, {
        header: 'View',
        groups: [{
          header: 'Views',
          orientation: ItemOrientation.Row,
          groupIconCss: 'e-icons e-print',
          collections: [{
            items: [{
              type: RibbonItemType.Button,
              overflowPriority: RibbonOverflowPriority.Critical,
              ribbonTooltipSettings: priorityTooltip('Read Mode', 'Critical'),
              buttonSettings: { iconCss: 'e-icons e-reading-view', content: 'Read Mode', clicked: () => { this.updateContent('Read Mode'); } }
            }, {
              type: RibbonItemType.Button,
              displayOptions: DisplayMode.Auto,
              overflowPriority: RibbonOverflowPriority.Critical,
              ribbonTooltipSettings: priorityTooltip('Print Layout', 'Critical'),
              buttonSettings: { iconCss: 'e-icons e-print', content: 'Print Layout', clicked: () => { this.updateContent('Print Layout'); } }
            }, {
              type: RibbonItemType.Button,
              displayOptions: DisplayMode.Overflow,
              overflowPriority: RibbonOverflowPriority.OverflowFirst,
              ribbonTooltipSettings: priorityTooltip('Web Layout', 'OverflowFirst'),
              buttonSettings: { iconCss: 'e-icons e-web-layout', content: 'Web Layout', clicked: () => { this.updateContent('Web Layout'); } }
            }]
          }]
        }, {
          header: 'Zoom',
          orientation: ItemOrientation.Row,
          groupIconCss: 'e-icons e-zoom-to-fit',
          collections: [{
            items: [{
              type: RibbonItemType.Button,
              overflowPriority: RibbonOverflowPriority.High,
              ribbonTooltipSettings: priorityTooltip('Zoom In', 'High'),
              buttonSettings: { iconCss: 'e-icons e-zoom-in', content: 'Zoom In', clicked: () => { this.updateContent('Zoom In'); } }
            }, {
              type: RibbonItemType.Button,
              overflowPriority: RibbonOverflowPriority.High,
              ribbonTooltipSettings: priorityTooltip('Zoom Out', 'High'),
              buttonSettings: { iconCss: 'e-icons e-zoom-out', content: 'Zoom Out', clicked: () => { this.updateContent('Zoom Out'); } }
            }]
          }]
        }, {
          header: 'Show',
          isCollapsible: false,
          collections: [{
            items: [{
              type: RibbonItemType.CheckBox,
              overflowPriority: RibbonOverflowPriority.High,
              ribbonTooltipSettings: priorityTooltip('Ruler', 'High'),
              checkBoxSettings: { label: 'Ruler', checked: false, change: () => { this.updateContent('Ruler'); } }
            }, {
              type: RibbonItemType.CheckBox,
              overflowPriority: RibbonOverflowPriority.Medium,
              ribbonTooltipSettings: priorityTooltip('Gridlines', 'Medium'),
              checkBoxSettings: { label: 'Gridlines', checked: false, change: () => { this.updateContent('Gridlines'); } }
            }, {
              type: RibbonItemType.CheckBox,
              overflowPriority: RibbonOverflowPriority.Low,
              ribbonTooltipSettings: priorityTooltip('Navigation Pane', 'Low'),
              checkBoxSettings: { label: 'Navigation Pane', checked: true, change: () => { this.updateContent('Navigation Pane'); } }
            }]
          }]
        }, {
          header: 'Dark Mode',
          isCollapsible: false,
          collections: [{
            items: [{
              type: RibbonItemType.Button,
              allowedSizes: RibbonItemSize.Large,
              overflowPriority: RibbonOverflowPriority.OverflowFirst,
              ribbonTooltipSettings: priorityTooltip('Dark Mode', 'OverflowFirst'),
              buttonSettings: { iconCss: 'e-icons e-contrast', content: 'Dark Mode', clicked: () => { this.updateContent('Dark Mode'); } }
            }]
          }]
        }]
      }]
    };
  },
  mounted: function () {
    const container = document.getElementById('overflowPriorityRibbonContainer');
    const slider = document.getElementById('overflowPrioritySlider').ej2_instances[0];
    this.sliderMax = container.offsetWidth;
    slider.max = this.sliderMax;
    slider.value = this.sliderMax;
    window.addEventListener('resize', this.onResize);
  },
  unmounted: function () {
    window.removeEventListener('resize', this.onResize);
  },
  methods: {
    enablePaste: function () {
      if (this.pasteEnabled) { return; }
      this.$refs.overflowPriorityRibbon.enableItem('pastebtn');
      this.pasteEnabled = true;
    },
    onChange: function (args) {
      const container = document.getElementById('overflowPriorityRibbonContainer');
      container.style.width = args.value + 'px';
      this.$refs.overflowPriorityRibbon.refreshLayout();
    },
    onResize: function () {
      const container = document.getElementById('overflowPriorityRibbonContainer');
      const slider = document.getElementById('overflowPrioritySlider').ej2_instances[0];
      container.style.width = '100%';
      this.sliderMax = container.offsetWidth;
      slider.max = this.sliderMax;
      slider.value = this.sliderMax;
      this.$refs.overflowPriorityRibbon.refreshLayout();
    },
    listItem: function (args) {
      this.updateContent('Pictures -> ' + args.text);
    },
    updateContent: function (args) {
      ToastUtility.show({
        target: '#overflowPriorityRibbonPlaceHolder',
        cssClass: 'e-toast-info',
        height: 25,
        width: 'auto',
        timeOut: 2000,
        newestOnTop: true,
        animation: { show: { effect: 'FadeIn' }, hide: { effect: 'FadeOut' } },
        position: { X: 'Right' },
        showCloseButton: true,
        content: 'Last clicked item is ' + args
      });
    }
  }
};
</script>

<style>
.overflow-priority-ribbon-container #overflowPriorityPictureList {
  display: none;
  border: 1px;
  box-shadow: 0 0 2px;
}

#overflowPriorityPictureddl-popup #overflowPriorityPictureList {
  display: block;
}

.overflow-priority-ribbon-container #overflowPriorityRibbonContainer {
  padding: 12px 20px 20px;
  background: linear-gradient(180deg, #f7f9fc 0%, #eceff3 100%);
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  height: 550px;
}

.overflow-priority-ribbon-container #overflowPriorityRibbonContainer .title-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 48px;
  flex: none;
  padding: 6px 8px 6px 4px;
  margin-bottom: 4px;
  border: 1px solid rgba(15, 60, 110, 0.08);
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.92);
  box-shadow: 0 2px 10px rgba(31, 52, 78, 0.06);
  color: #242424;
  font-family: 'Segoe UI', -apple-system, Roboto, sans-serif;
  white-space: nowrap;
}

.overflow-priority-ribbon-container #overflowPriorityRibbonContainer .title-left {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
  max-width: 38%;
}

.overflow-priority-ribbon-container #overflowPriorityRibbonContainer .app-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  flex: none;
  border-radius: 7px;
  background: linear-gradient(145deg, #2b7cd3 0%, #185abd 100%);
  color: #fff;
  font-family: 'Segoe UI', sans-serif;
  font-size: 17px;
  font-weight: 700;
  line-height: 34px;
  box-shadow: 0 3px 8px rgba(24, 90, 189, 0.22);
}

.overflow-priority-ribbon-container #overflowPriorityRibbonContainer .document-meta {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.overflow-priority-ribbon-container #overflowPriorityRibbonContainer .doc-name {
  font-size: 14px;
  line-height: 18px;
  font-weight: 600;
  overflow: hidden;
  text-overflow: ellipsis;
}

.overflow-priority-ribbon-container #overflowPriorityRibbonContainer .save-status {
  display: flex;
  align-items: center;
  gap: 5px;
  color: #616161;
  font-size: 11px;
  line-height: 14px;
}

.overflow-priority-ribbon-container #overflowPriorityRibbonContainer .save-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #107c10;
}

.overflow-priority-ribbon-container #overflowPriorityRibbonContainer .title-actions {
  display: flex;
  align-items: center;
  gap: 6px;
}

.overflow-priority-ribbon-container #overflowPriorityRibbonContainer .header-icon-button,
.overflow-priority-ribbon-container #overflowPriorityRibbonContainer .profile-button,
.overflow-priority-ribbon-container #overflowPriorityRibbonContainer .share-button {
  border: 0;
  font-family: 'Segoe UI', sans-serif;
  cursor: pointer;
}

.overflow-priority-ribbon-container #overflowPriorityRibbonContainer .header-icon-button {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: transparent;
  color: #424242;
}

.overflow-priority-ribbon-container #overflowPriorityRibbonContainer .header-icon-button:hover,
.overflow-priority-ribbon-container #overflowPriorityRibbonContainer .profile-button:hover,
.overflow-priority-ribbon-container #overflowPriorityRibbonContainer .share-button:hover {
  box-shadow: 0 0 0 2px rgba(15, 108, 189, 0.14);
}

.overflow-priority-ribbon-container #overflowPriorityRibbonContainer .comments-icon {
  display: inline-block;
  width: 15px;
  height: 12px;
  border: 1.5px solid currentColor;
  border-radius: 3px;
  position: relative;
  top: 1px;
}

.overflow-priority-ribbon-container #overflowPriorityRibbonContainer .comments-icon::after {
  content: '';
  position: absolute;
  width: 5px;
  height: 5px;
  left: 2px;
  bottom: -4px;
  border-left: 1.5px solid currentColor;
  border-bottom: 1.5px solid currentColor;
  transform: rotate(-45deg);
  background: #fff;
}

.overflow-priority-ribbon-container #overflowPriorityRibbonContainer .share-button {
  height: 32px;
  padding: 0 16px;
  border-radius: 6px;
  background: #0f6cbd;
  color: #fff;
  font-size: 12px;
  font-weight: 600;
  box-shadow: 0 2px 5px rgba(15, 108, 189, 0.18);
}

.overflow-priority-ribbon-container #overflowPriorityRibbonContainer .profile-button {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: #735da8;
  color: #fff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.overflow-priority-ribbon-container #overflowPriorityRibbonContainer .profile-icon {
  width: 14px;
  height: 14px;
  display: block;
  position: relative;
}

.overflow-priority-ribbon-container #overflowPriorityRibbonContainer .profile-icon::before {
  content: '';
  position: absolute;
  width: 6px;
  height: 6px;
  left: 4px;
  top: 1px;
  border: 1.5px solid #fff;
  border-radius: 50%;
}

.overflow-priority-ribbon-container #overflowPriorityRibbonContainer .profile-icon::after {
  content: '';
  position: absolute;
  width: 12px;
  height: 6px;
  left: 1px;
  bottom: 0;
  border: 1.5px solid #fff;
  border-bottom: 0;
  border-radius: 8px 8px 0 0;
}

.overflow-priority-ribbon-container #overflowPriorityRibbonContainer .resize-title {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  width: 100%;
  height: 38px;
  flex: none;
  box-sizing: border-box;
  white-space: nowrap;
}

.overflow-priority-ribbon-container #overflowPriorityRibbonContainer .resize-control {
  display: flex;
  align-items: center;
  gap: 10px;
}

.overflow-priority-ribbon-container #overflowPriorityRibbonContainer .resize-label {
  display: block;
  flex: 0 0 auto;
  color: #323130;
  font-family: 'Segoe UI', sans-serif;
  font-size: 14px;
  font-weight: 600;
  line-height: 38px;
  white-space: nowrap;
}

.overflow-priority-ribbon-container #overflowPrioritySlider {
  width: 180px;
  max-width: 180px;
  min-width: 70px;
  flex: 0 1 180px;
}

.overflow-priority-ribbon-container #overflowPriorityRibbon {
  box-sizing: border-box;
}

.overflow-priority-ribbon-container #overflowPriorityRibbonPlaceHolder {
  flex-grow: 1;
  background-color: transparent;
  box-sizing: border-box;
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 15px;
}

.overflow-priority-ribbon-container #overflowPrioritySlider .e-slider-track {
  background: #848587;
}

.overflow-priority-ribbon-container #overflowPriorityRibbonPlaceHolder .content1 {
  background-color: #3a9ae5;
  width: 150px;
  height: 50%;
}

.overflow-priority-ribbon-container #overflowPriorityRibbonPlaceHolder .content2 {
  background-color: #9d9c9a;
  width: calc(100% - 160px);
  height: 50%;
}

.overflow-priority-ribbon-container #overflowPriorityRibbonPlaceHolder .content3 {
  background-color: #7f7e7d;
  width: 150px;
  height: calc(50% - 60px);
}

.overflow-priority-ribbon-container #overflowPriorityRibbonPlaceHolder .content4 {
  background-color: #c8c6c4;
  width: calc(100% - 160px);
  height: calc(50% - 60px);
}

.overflow-priority-ribbon-container #overflowPriorityRibbonPlaceHolder .e-toast-close-icon {
  position: absolute;
  top: 50%;
  right: 2px;
  transform: translateY(-50%);
  margin: 0;
}

.overflow-priority-ribbon-container #overflowPriorityRibbonPlaceHolder .e-toast-content {
  padding-right: 25px;
}

.overflow-priority-ribbon-container #overflowPriorityRibbonPlaceHolder .e-slider-container {
  height: 2px;
}

.overflow-priority-ribbon-container .font-group .e-ribbon-group-content {
  justify-content: center;
}

.overflow-priority-ribbon-container .e-ribbon:not(.e-ribbon-simplified-mode) #paragraph .e-ribbon-group-content {
  justify-content: center;
}

.overflow-priority-ribbon-container .e-insert-hierarchy-charts {
  transform: scale(1.6);
}

.overflow-priority-ribbon-container .e-ribbon:not(.e-ribbon-simplified-mode) #styles .e-ribbon-collection {
  height: 100%;
  align-items: center;
}

.overflow-priority-ribbon-container .e-ribbon:not(.e-ribbon-simplified-mode) #overflowPriorityStyleGallery_container {
  height: 52px;
  min-height: 52px;
  max-height: 52px;
  align-items: center;
}

.overflow-priority-ribbon-container .e-ribbon:not(.e-ribbon-simplified-mode) #overflowPriorityStyleGallery_container .e-ribbon-gallery-wrapper,
.overflow-priority-ribbon-container .e-ribbon:not(.e-ribbon-simplified-mode) #overflowPriorityStyleGallery_container .e-ribbon-gallery-button {
  height: 52px;
  min-height: 52px;
  max-height: 52px;
}

.tailwind3 .overflow-priority-ribbon-container .e-ribbon.e-ribbon-simplified-mode #overflowPriorityStyleGallery_container .e-ribbon-gallery-text,
.tailwind3-dark .overflow-priority-ribbon-container .e-ribbon.e-ribbon-simplified-mode #overflowPriorityStyleGallery_container .e-ribbon-gallery-text {
  line-height: 16px;
}

.overflow-priority-ribbon-container .e-ribbon:not(.e-ribbon-simplified-mode) #overflowPriorityStyleGallery_container .e-ribbon-gallery-item.e-ribbon-gallery-selected,
.overflow-priority-ribbon-container .e-ribbon:not(.e-ribbon-simplified-mode) #overflowPriorityStyleGallery_container .e-ribbon-gallery-item:hover {
  padding: 2px;
  background-clip: content-box;
  border-color: transparent;
}

.overflow-priority-ribbon-container #overflowPriorityRibbon #overflowPriorityStyleGallery_container .e-ribbon-gallery-button {
  border-left: 1px solid #c4c7c5;
}

#overflowPriorityStyleGallery_galleryPopup .e-ribbon-gallery-item {
  flex: 0 0 69px;
  width: 69px;
}

.overflow-priority-ribbon-container #paragraph .e-ribbon-group-overflow-ddb,
.overflow-priority-ribbon-container #font .e-ribbon-group-overflow-ddb {
  min-width: 0;
  width: auto;
  padding: 0 2px;
}

.overflow-priority-ribbon-container #paragraph .e-ribbon-group-overflow-ddb .e-btn,
.overflow-priority-ribbon-container #font .e-ribbon-group-overflow-ddb .e-btn,
.overflow-priority-ribbon-container #paragraph .e-ribbon-group-overflow-ddb .e-dropdown-btn,
.overflow-priority-ribbon-container #font .e-ribbon-group-overflow-ddb .e-dropdown-btn {
  min-width: 0;
  padding-left: 2px;
  padding-right: 2px;
}

body[class*="dark"] .overflow-priority-ribbon-container #overflowPriorityRibbonContainer,
body[class*="high"] .overflow-priority-ribbon-container #overflowPriorityRibbonContainer {
  background: #a7a7a742;
}

.e-bigger .overflow-priority-ribbon-container #overflowPriorityPictureList .e-list-header {
  background-color: white;
}

body[class*="dark"].e-bigger .overflow-priority-ribbon-container #overflowPriorityPictureList .e-list-header,
body[class*="high"].e-bigger .overflow-priority-ribbon-container #overflowPriorityPictureList .e-list-header {
  background-color: #212529;
}

.e-bigger .overflow-priority-ribbon-container #overflowPriorityPictureList ul {
  padding: 0;
  margin-top: 0;
}

.overflow-priority-ribbon-container #header_footer .e-ribbon-group-overflow-ddb {
  min-width: 10ch;
  height: 85px;
}

.bootstrap5\.3.e-bigger .overflow-priority-ribbon-container #overflowPriorityRibbonPlaceHolder .e-toast-content:last-child {
  padding: 0;
}

.bootstrap5\.3.e-bigger .overflow-priority-ribbon-container #overflowPriorityRibbonPlaceHolder .e-toast-content:first-child {
  padding: 10px;
}
</style>
