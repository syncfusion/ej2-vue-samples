<template>
  <div>
    <div class="col-lg-8 control-section" style="width: 64%">
      <div class="content-wrapper" style="width: 100%; min-height: 430px;">
        <div class="barcode-sample-preview">
          <div class="barcode-sample-preview-control">
            <div ref="dotcodeContainer"></div>
          </div>
        </div>
        <p v-if="symbolInfo" id="symbol-info" class="symbol-info" role="status">{{ symbolInfo }}</p>
        <div v-if="errorMessage" id="invalid-message" class="errorMessage" role="alert">{{ errorMessage }}</div>
      </div>
    </div>

    <div class="col-lg-4 property-section" style="padding-right: 0px; padding-left: 18px;">
      <div class="property-panel-header">Properties</div>
      <div id="propertypanel" class="e-remove-selection"></div>
      <div class="property-section-content">
        <div class="row sb-child-row">
          <div class="col-xs-2 top barcode-panel-left">Value</div>
          <div class="col-xs-10 barcode-panel-left">
            <ejs-textbox id="barcodeValue" :value="value" :change="valueChange"></ejs-textbox>
          </div>
        </div>

        <div class="row sb-child-row">
          <div class="col-xs-2 top barcode-panel-left">Width</div>
          <div class="col-xs-4 barcode-panel-left">
            <ejs-numerictextbox id="width" format="###" :value="300" :step="2" :min="120" :max="900" :change="widthChange"></ejs-numerictextbox>
          </div>
          <div class="col-xs-2 top barcode-panel-left">Height</div>
          <div class="col-xs-4 barcode-panel-left">
            <ejs-numerictextbox id="height" format="###" :value="250" :step="2" :min="100" :max="600" :change="heightChange"></ejs-numerictextbox>
          </div>
        </div>

        <div class="row sb-child-row">
          <div class="col-xs-3 top barcode-panel-left">Display Text</div>
          <div class="col-xs-9 barcode-panel-left">
            <ejs-textbox id="displayText" :value="displayText.text" :change="displayTextChange"></ejs-textbox>
          </div>
        </div>

        <div class="row sb-child-row">
          <div class="col-xs-6 barcode-panel-left">
            <div class="col-xs-2 barcode-panel-left">
              <ejs-checkbox id="textVisibility" :checked="true" :change="textVisibilityChange"></ejs-checkbox>
            </div>
            <div class="col-xs-10 barcode-panel-left">Text Visibility</div>
          </div>
          <div class="col-xs-6 barcode-panel-left">
            <div class="col-xs-2 barcode-panel-left">
              <ejs-checkbox id="svgMode" :checked="true" :change="svgModeChange"></ejs-checkbox>
            </div>
            <div class="col-xs-10 barcode-panel-left">SVG Mode</div>
          </div>
        </div>

        <div class="row sb-child-row">
          <div style="padding-top: 10px;">
            <div class="col-xs-3 barcode-panel-left" style="padding-top: 5px;">BG Color</div>
            <div class="col-xs-3 barcode-panel-left">
              <ejs-colorpicker id="bgColor" :value="backgroundColor" :change="bgColorChange"></ejs-colorpicker>
            </div>
            <div class="col-xs-3 barcode-panel-left" style="padding-top: 5px;">Fore Color</div>
            <div class="col-xs-3 barcode-panel-left">
              <ejs-colorpicker id="foreColor" :value="foreColor" :change="foreColorChange"></ejs-colorpicker>
            </div>
          </div>
        </div>

        <div class="property-panel-header">Margin</div>
        <div class="row sb-child-row">
          <div class="col-xs-2 top barcode-panel-left">Left</div>
          <div class="col-xs-4 barcode-panel-left">
            <ejs-numerictextbox id="marginLeft" format="###" :value="margin.left" :step="1" :min="0" :max="40" :change="marginLeftChange"></ejs-numerictextbox>
          </div>
          <div class="col-xs-2 top barcode-panel-left">Right</div>
          <div class="col-xs-4 barcode-panel-left">
            <ejs-numerictextbox id="marginRight" format="###" :value="margin.right" :step="1" :min="0" :max="40" :change="marginRightChange"></ejs-numerictextbox>
          </div>
        </div>

        <div class="row sb-child-row">
          <div class="col-xs-2 top barcode-panel-left">Top</div>
          <div class="col-xs-4 barcode-panel-left">
            <ejs-numerictextbox id="marginTop" format="###" :value="margin.top" :step="1" :min="0" :max="40" :change="marginTopChange"></ejs-numerictextbox>
          </div>
          <div class="col-xs-2 top barcode-panel-left">Bottom</div>
          <div class="col-xs-4 barcode-panel-left">
            <ejs-numerictextbox id="marginBottom" format="###" :value="margin.bottom" :step="1" :min="0" :max="40" :change="marginBottomChange"></ejs-numerictextbox>
          </div>
        </div>

        <div class="row sb-child-row">
          <div class="col-xs-3 top barcode-panel-left">Columns</div>
          <div class="col-xs-9 barcode-panel-left">
            <ejs-dropdownlist id="columns" :dataSource="columnOptions" :fields="dropDownFields" :value="columns" :change="columnsChange"></ejs-dropdownlist>
          </div>
        </div>

        <div class="row sb-child-row">
          <div class="col-xs-6 top barcode-panel-left">
            <ejs-button id="downloadButton" :onClick="onDownloadbuttonClick">Download PNG</ejs-button>
          </div>
        </div>
      </div>
    </div>

    <div id="action-description">
      <p>This sample demonstrates how to generate a GS1 DotCode barcode. It encodes GS1 application identifiers in a compact dot-based matrix for dense packaging and traceability labels.</p>
    </div>
    <div id="description">
      <p>Customize the barcode with the following options:</p>
      <ul>
        <li>GS1 data: Enable GS1 encoding and modify the element string in <code>value</code>.</li>
        <li>Size: Adjust <code>width</code> and <code>height</code> to control the symbol dimensions.</li>
        <li>Columns: Set <code>columns</code> to control the DotCode layout.</li>
        <li>Colors: Set <code>backgroundColor</code> and <code>foreColor</code> to customize the symbol.</li>
        <li>Text display: Edit <code>displayText.text</code> and toggle <code>displayText.visibility</code>.</li>
        <li>Spacing: Adjust the left, right, top, and bottom values in <code>margin</code>.</li>
        <li>Export: Use Download PNG to save the generated GS1 DotCode as an image.</li>
      </ul>
    </div>
  </div>
</template>

<style>
.row {
  margin-left: 0px;
  margin-right: 0px;
}
.top {
  margin-top: 10px;
}
.sb-child-row {
  margin-top: 8px;
}
.barcode-panel-left {
  padding-left: 0px;
}
.barcode-sample-preview {
  margin: 14px 17px;
  min-width: 280px;
  min-height: 280px;
  box-sizing: border-box;
  display: flex;
  justify-content: center;
  align-items: center;
  overflow-x: auto;
  border: 2px solid lightgray;
  padding: 24px;
}
.barcode-sample-preview-control {
  display: flex;
  flex: 0 0 auto;
  justify-content: center;
  align-items: center;
  width: 100%;
}
.barcode-sample-preview-control .e-control {
  max-width: 100%;
}
.barcode-sample-preview-control svg,
.barcode-sample-preview-control canvas {
  max-width: 100%;
  height: auto;
}
.symbol-info {
  margin: 12px 0 0;
  min-height: 20px;
  font-size: 13px;
  font-weight: 600;
}
.errorMessage {
  display: block;
  margin: 12px 14px;
  padding: 8px 10px;
  color: #a4262c;
  background: #fde7e9;
}
</style>

<script>
import { CheckBoxComponent, ButtonComponent } from '@syncfusion/ej2-vue-buttons';
import { NumericTextBoxComponent, TextBoxComponent, ColorPickerComponent } from '@syncfusion/ej2-vue-inputs';
import { DropDownListComponent } from '@syncfusion/ej2-vue-dropdowns';
import { DotCodeGenerator } from '@syncfusion/ej2-barcode-generator';

let barcodeInstance;

export default {
  components: {
    'ejs-checkbox': CheckBoxComponent,
    'ejs-button': ButtonComponent,
    'ejs-textbox': TextBoxComponent,
    'ejs-numerictextbox': NumericTextBoxComponent,
    'ejs-colorpicker': ColorPickerComponent,
    'ejs-dropdownlist': DropDownListComponent
  },
  data: function() {
    return {
      width: '300px',
      height: '250px',
      mode: 'SVG',
      value: '(01)12345678901231(10)BATCH123(17)251231',
      displayText: { text: 'Pharmaceutical Labeling', visibility: true },
      backgroundColor: '#ffffff',
      foreColor: '#000000',
      margin: { left: 10, right: 10, top: 10, bottom: 10 },
      columns: 0,
      columnOptions: [
        { value: 0, text: 'Auto' },
        { value: 5, text: '5' },
        { value: 8, text: '8' },
        { value: 10, text: '10' },
        { value: 12, text: '12' },
        { value: 16, text: '16' },
        { value: 20, text: '20' },
        { value: 24, text: '24' },
        { value: 32, text: '32' },
        { value: 40, text: '40' }
      ],
      dropDownFields: { text: 'text', value: 'value' },
      errorMessage: '',
      symbolInfo: ''
    };
  },
  methods: {
    showInvalid(args) {
      this.errorMessage = args.message;
      this.symbolInfo = '';
    },
    clearInfo() {
      this.errorMessage = '';
      this.symbolInfo = '';
    },
    valueChange(args) {
      barcodeInstance.value = args.value.toString();
      this.clearInfo();
    },
    widthChange(args) {
      if (args.value > 0) {
        barcodeInstance.width = args.value + 'px';
      }
      this.clearInfo();
    },
    heightChange(args) {
      if (args.value > 0) {
        barcodeInstance.height = args.value + 'px';
      }
      this.clearInfo();
    },
    displayTextChange(args) {
      barcodeInstance.displayText.text = args.value.toString();
      this.clearInfo();
    },
    textVisibilityChange(args) {
      barcodeInstance.displayText.visibility = args.checked;
      this.clearInfo();
    },
    svgModeChange(args) {
      barcodeInstance.mode = args.checked ? 'SVG' : 'Canvas';
      this.clearInfo();
    },
    bgColorChange(args) {
      barcodeInstance.backgroundColor = args.currentValue.hex;
      this.clearInfo();
    },
    foreColorChange(args) {
      barcodeInstance.foreColor = args.currentValue.hex;
      this.clearInfo();
    },
    marginLeftChange(args) {
      barcodeInstance.margin.left = args.value;
      this.clearInfo();
    },
    marginRightChange(args) {
      barcodeInstance.margin.right = args.value;
      this.clearInfo();
    },
    marginTopChange(args) {
      barcodeInstance.margin.top = args.value;
      this.clearInfo();
    },
    marginBottomChange(args) {
      barcodeInstance.margin.bottom = args.value;
      this.clearInfo();
    },
    columnsChange(args) {
      if (args.itemData) {
        this.columns = args.itemData.value;
        barcodeInstance.columns = args.itemData.value;
      }
      this.clearInfo();
    },
    onDownloadbuttonClick() {
      barcodeInstance.exportImage('GS1DotCode', 'PNG');
    }
  },
  mounted: function() {
    barcodeInstance = new DotCodeGenerator({
      mode: this.mode,
      value: this.value,
      displayText: this.displayText,
      width: this.width,
      height: this.height,
      margin: this.margin,
      backgroundColor: this.backgroundColor,
      foreColor: this.foreColor,
      columns: this.columns,
      enableGS1: true,
      invalid: (args) => {
        this.showInvalid(args);
      }
    });
    barcodeInstance.appendTo(this.$refs.dotcodeContainer);
  }
};
</script>
