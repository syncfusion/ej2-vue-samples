<template>
  <div>
    <div class="col-lg-8 control-section" style="width: 64%">
      <div class="content-wrapper" style="width: 100%; min-height: 430px;">
        <div class="barcode-sample-preview">
          <div class="barcode-sample-preview-control">
            <ejs-barcodegenerator
              id="barcode"
              ref="barcodeControl"
              :invalid="invalidInput"
              :width="width"
              :height="height"
              :type="type"
              :value="value"
              :mode="mode"
              :displayText="displayText"
              :backgroundColor="backgroundColor"
              :foreColor="foreColor"
              :margin="margin"
              :bearerBar="bearerBar"
              :bearerBarWidth="bearerBarWidth"
            ></ejs-barcodegenerator>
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
          <div class="col-xs-3 top barcode-panel-left">Bearer Bar</div>
          <div class="col-xs-9 barcode-panel-left">
            <ejs-dropdownlist
              id="bearerBar"
              :dataSource="bearerBarOptions"
              :fields="dropDownFields"
              :value="bearerBar"
              :change="bearerBarChange"
            ></ejs-dropdownlist>
          </div>
        </div>

        <div class="row sb-child-row">
          <div class="col-xs-3 top barcode-panel-left">Bar Width</div>
          <div class="col-xs-9 barcode-panel-left">
            <ejs-numerictextbox id="bearerBarWidth" format="###" :value="bearerBarWidth" :step="1" :min="1" :max="10" :change="bearerBarWidthChange"></ejs-numerictextbox>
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
      <p>This sample demonstrates how to generate an ITF-14 barcode. Designed for carton and case-level identification, this linear barcode encodes a 14-digit Global Trade Item Number (GTIN) in a compact, high-density format, making it ideal for packaging, warehousing, distribution, and supply chain applications.</p>
    </div>
    <div id="description">
      <p>Customize the barcode with the following options:</p>
      <ul>
        <li>Type: The <code>type</code> is set to <code>ITF14</code>.</li>
        <li>Content and size: Modify the 14-digit GTIN in <code>value</code> and adjust <code>width</code> and <code>height</code>.</li>
        <li>Colors: Set <code>backgroundColor</code> and <code>foreColor</code> to customize the symbol.</li>
        <li>Text display: Edit <code>displayText.text</code> and toggle <code>displayText.visibility</code>.</li>
        <li>Spacing: Adjust the left, right, top, and bottom values in <code>margin</code>.</li>
        <li>Bearer bars: Configure <code>bearerBar</code> and <code>bearerBarWidth</code> for carton-level printing.</li>
        <li>Export: Use Download PNG to save the generated barcode as an image.</li>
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
import { BarcodeGeneratorComponent } from '@syncfusion/ej2-vue-barcode-generator';
import { NumericTextBoxComponent, TextBoxComponent, ColorPickerComponent } from '@syncfusion/ej2-vue-inputs';
import { DropDownListComponent } from '@syncfusion/ej2-vue-dropdowns';

let barcodeInstance;

export default {
  components: {
    'ejs-barcodegenerator': BarcodeGeneratorComponent,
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
      type: 'ITF14',
      value: '12345678901231',
      displayText: { text: 'Carton Identification', visibility: true },
      backgroundColor: '#ffffff',
      foreColor: '#000000',
      margin: { left: 10, right: 10, top: 10, bottom: 10 },
      bearerBar: 'Frame',
      bearerBarWidth: 5,
      bearerBarOptions: [
        { value: 'None', text: 'None' },
        { value: 'Horizontal', text: 'Horizontal' },
        { value: 'Frame', text: 'Frame' }
      ],
      dropDownFields: { text: 'text', value: 'value' },
      errorMessage: '',
      symbolInfo: ''
    };
  },
  methods: {
    showInvalid(args) {
      const message = (args && args.message) ? args.message : 'Invalid barcode input';
      this.errorMessage = message;
      this.symbolInfo = '';
    },
    clearInfo() {
      this.errorMessage = '';
      this.symbolInfo = '';
    },
    invalidInput(args) {
      this.showInvalid(args);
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
    bearerBarChange(args) {
      if (args.itemData) {
        barcodeInstance.bearerBar = args.itemData.value;
      }
      this.clearInfo();
    },
    bearerBarWidthChange(args) {
      barcodeInstance.bearerBarWidth = args.value;
      this.clearInfo();
    },
    onDownloadbuttonClick() {
      barcodeInstance.exportImage('ITF14', 'PNG');
    }
  },
  mounted: function() {
    barcodeInstance = this.$refs.barcodeControl.ej2Instances;
  }
};
</script>
