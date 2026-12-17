<template>
  <div>
    <div class="col-lg-8 control-section" style="width: 64%">
      <div class="content-wrapper" style="width: 100%; min-height: 430px;">
        <div class="barcode-sample-preview">
          <div class="barcode-sample-preview-control">
            <div ref="aztecContainer"></div>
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
            <ejs-numerictextbox id="width" format="###" :value="320" :step="2" :min="120" :max="900" :change="widthChange"></ejs-numerictextbox>
          </div>
          <div class="col-xs-2 top barcode-panel-left">Height</div>
          <div class="col-xs-4 barcode-panel-left">
            <ejs-numerictextbox id="height" format="###" :value="260" :step="2" :min="100" :max="600" :change="heightChange"></ejs-numerictextbox>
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
          <div class="col-xs-4 top barcode-panel-left">Symbol Form</div>
          <div class="col-xs-8 barcode-panel-left">
            <ejs-dropdownlist id="symbolForm" :dataSource="symbolFormOptions" :fields="dropDownFields" :value="symbolForm" :change="symbolFormChange"></ejs-dropdownlist>
          </div>
        </div>

        <div class="row sb-child-row">
          <div class="col-xs-4 top barcode-panel-left">Layers</div>
          <div class="col-xs-8 barcode-panel-left">
            <ejs-numerictextbox ref="layersObj" id="layers" format="###" :value="0" :step="1" :min="0" :max="32" :change="layersChange"></ejs-numerictextbox>
          </div>
        </div>

        <div class="row sb-child-row">
          <div class="col-xs-4 top barcode-panel-left">Error Correction (%)</div>
          <div class="col-xs-8 barcode-panel-left">
            <ejs-numerictextbox id="errorCorrection" format="###" :value="23" :step="1" :min="5" :max="95" :change="errorCorrectionChange"></ejs-numerictextbox>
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
      <p>This sample demonstrates how an Aztec barcode can represent a concert ticket. The barcode value contains the ticket reference, concert date, and admission area, while the display text shows a concise summary of the ticket details.</p>
    </div>
    <div id="description">
      <p>Customize the Aztec barcode with the following options:</p>
      <ul>
        <li>Content and appearance: Change <strong><code>value</code></strong>, <strong><code>width</code></strong>, <strong><code>height</code></strong>, <strong><code>backgroundColor</code></strong>, <strong><code>foreColor</code></strong>, <strong><code>displayText.text</code></strong>, <strong><code>displayText.visibility</code></strong>, and <strong><code>margin</code></strong>.</li>
        <li>Symbol form: Set <strong><code>symbolForm</code></strong> to <code>Compact</code> for smaller amounts of data (1 to 4 layers), or <code>Full</code> for larger amounts of data (1 to 32 layers). Choose <code>Auto</code> to select the smallest suitable form automatically.</li>
        <li>Layers: Use <strong><code>layers</code></strong> to control the symbol's size and data capacity, or set it to 0 for automatic layer selection.</li>
        <li>Error correction: Increase <strong><code>errorCorrectionPercentage</code></strong> to improve readability if part of the barcode is damaged or unclear; higher error correction may require a larger symbol.</li>
        <li>Export: Select Download PNG to save the generated barcode.</li>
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
import { AztecGenerator } from '@syncfusion/ej2-barcode-generator';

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
      value: 'TKT-7842|2026-07-18|GA-042|ADMIT-1',
      displayText: { text: 'Summer Fest | GA 42', visibility: true },
      backgroundColor: '#ffffff',
      foreColor: '#000000',
      margin: { left: 10, right: 10, top: 10, bottom: 10 },
      symbolForm: 'Auto',
      symbolFormOptions: [
        { value: 'Auto', text: 'Auto' },
        { value: 'Compact', text: 'Compact' },
        { value: 'Full', text: 'Full' }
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
    symbolFormChange(args) {
      if (args.itemData) {
        this.symbolForm = args.itemData.value;
        barcodeInstance.symbolForm = args.itemData.value;
        const layers = this.$refs.layersObj.ej2Instances;
        layers.max = this.symbolForm === 'Compact' ? 4 : 32;
        if (layers.value > layers.max) {
          layers.value = layers.max;
        }
      }
      this.clearInfo();
    },
    layersChange(args) {
      if (args.value !== null && args.value !== undefined) {
        barcodeInstance.layers = args.value;
      }
      this.clearInfo();
    },
    errorCorrectionChange(args) {
      if (args.value !== null && args.value !== undefined) {
        barcodeInstance.errorCorrectionPercentage = args.value;
      }
      this.clearInfo();
    },
    onDownloadbuttonClick() {
      barcodeInstance.exportImage('Aztec', 'PNG');
    }
  },
  mounted: function() {
    barcodeInstance = new AztecGenerator({
      mode: this.mode,
      value: this.value,
      displayText: this.displayText,
      width: this.width,
      height: this.height,
      margin: this.margin,
      backgroundColor: this.backgroundColor,
      foreColor: this.foreColor,
      symbolForm: this.symbolForm,
      layers: 0,
      errorCorrectionPercentage: 23,
      invalid: (args) => {
        this.showInvalid(args);
      }
    });
    barcodeInstance.appendTo(this.$refs.aztecContainer);
  }
};
</script>
