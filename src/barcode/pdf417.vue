<template>
  <div>
    <div class="col-lg-8 control-section" style="width: 64%">
      <div class="content-wrapper" style="width: 100%;height: 430px;">
        <div class="barcodecenter">
          <div class="pdf417-centercontrol">
            <ejs-pdf417generator
              id="barcode"
              ref="barcodeControl"
              :invalid="invalidInput"
              :width="width"
              :height="height"
              :value="value"
              :mode="mode"
              :displayText="displaytext"
              :errorCorrectionLevel="errorCorrectionLevel"
              :compactionMode="compactionMode"
              :rowHeightRatio="rowHeightRatio"
              :isCompact="isCompact"
              :backgroundColor="backgroundColor"
              :foreColor="foreColor"
            ></ejs-pdf417generator>
            <div v-if="errorMessage" class="errorMessage" id="invalid-message" role="alert" aria-live="polite">
              {{ errorMessage }}
            </div>
            <div v-if="symbolInfoText" class="symbol-info" id="symbol-info" role="status">
              {{ symbolInfoText }}
            </div>
          </div>
        </div>
      </div>
    </div>
    <div
      class="col-lg-4 property-section"
      style="padding-right: 0px;
padding-left: 18px;"
    >
      <div class="property-panel-header">Properties</div>
      <div id="propertypanel" class="e-remove-selection"></div>
      <div class="property-section-content">
        <div class="row sb-child-row">
          <div class="col-xs-2 top barcode-panel-left"> Value </div>
          <div class="col-xs-10 barcode-panel-left">
            <div id="barcodevaluediv">
              <ejs-textbox id="textbox" value="INV|SKU=ITEM-001245|ITEM=BARCODE_SCANNER|CATEGORY=ELECTRONICS|BATCH=B20261008|SERIAL=SN004582|LOCATION=WAREHOUSE-A3-RACK-07|QUANTITY=25|RECEIVED=2026-10-08|STATUS=AVAILABLE" :change="textboxchange"></ejs-textbox>
            </div>
          </div>
        </div>
        <div class="row sb-child-row">
          <div>
            <div class="col-xs-2 top barcode-panel-left"> Width </div>
            <div class="col-xs-4 barcode-panel-left" >
              <ejs-numerictextbox
                id="width"
                format="###.##"
                :value="400"
                :step="2"
                :min="350"
                :max="450"
                :change="widthchange"
              ></ejs-numerictextbox>
            </div>
          </div>
          <div>
            <div class="col-xs-2 top barcode-panel-left"> Height </div>
            <div class="col-xs-4 barcode-panel-left" >
              <ejs-numerictextbox
                id="height"
                format="###.##"
                :value="300"
                :step="2"
                :min="250"
                :max="350"
                :change="heightchange"
              ></ejs-numerictextbox>
            </div>
          </div>
        </div>

        <div class="row sb-child-row">
          <div>
            <div class="col-xs-2 top barcode-panel-left"> Rows </div>
            <div class="col-xs-4 barcode-panel-left" >
              <ejs-numerictextbox
                ref="rows"
                id="rows"
                format="###"
                :value="31"
                :step="1"
                :min="3"
                :max="90"
                :change="rowschange"
              ></ejs-numerictextbox>
            </div>
          </div>
          <div>
            <div class="col-xs-2 top barcode-panel-left"> Columns </div>
            <div class="col-xs-4 barcode-panel-left" >
              <ejs-numerictextbox
                ref="columns"
                id="columns"
                format="###"
                :value="4"
                :step="1"
                :min="1"
                :max="30"
                :change="columnschange"
              ></ejs-numerictextbox>
            </div>
          </div>
        </div>

        <div class="row sb-child-row">
          <div class="col-xs-4 top barcode-panel-left">Size Mode</div>
          <div class="col-xs-8 barcode-panel-left">
            <ejs-dropdownlist
              id="sizeMode_pdf417"
              :dataSource="sizeModeSrc"
              :fields="sizeModeFields"
              value="Fit"
              width="100%"
              :change="sizeModeChange"
            />
          </div>
        </div>
        <div class="row sb-child-row">
          <div class="col-xs-4 top barcode-panel-left">XDimension</div>
          <div class="col-xs-8 barcode-panel-left">
            <ejs-numerictextbox
              id="xDimension_pdf417"
              format="###.##"
              :value="2"
              :step="1"
              :min="1"
              :change="xDimensionChange"
            ></ejs-numerictextbox>
          </div>
        </div>
        <div class="row sb-child-row">
          <div class="col-xs-3 top barcode-panel-left">Display Text</div>
          <div class="col-xs-9 barcode-panel-left">
            <div style="padding-bottom: 8px">
              <ejs-textbox id="displayText" value="Inventory Tag" :change="displayTextchange"></ejs-textbox>
            </div>
          </div>
        </div>
        <div class="row sb-child-row" style="padding-top: 10px">
          <div class="col-xs-6 barcode-panel-left">
            <div class="col-xs-2 barcode-panel-left">
              <ejs-checkbox id="textVisibility" :checked="true" :change="textVisibilitychange"></ejs-checkbox>
            </div>
            <div class="col-xs-10 barcode-panel-left">Text Visibility</div>
          </div>
          <div class="col-xs-6 barcode-panel-left">
            <div class="col-xs-2 barcode-panel-left">
              <ejs-checkbox id="isCompact" :checked="false" :change="isCompactchange"></ejs-checkbox>
            </div>
            <div class="col-xs-10 barcode-panel-left">Is Compact</div>
          </div>
        </div>

        <div class="row sb-child-row">
          <div style="padding-top: 10px;">
            <div class="col-xs-3 barcode-panel-left" style="padding-top: 5px;">BG Color</div>
            <div class="col-xs-3 barcode-panel-left" >
              <ejs-colorpicker
                ref="bgColor"
                id="bgColor"
                :value="bgcolorvalue"
                :change="bgColorchange"
              ></ejs-colorpicker>
            </div>
            <div class="col-xs-3 barcode-panel-left" style="padding-top: 5px;">Fore Color</div>
            <div class="col-xs-3 barcode-panel-left">
              <ejs-colorpicker
                ref="foreColor"
                id="foreColor"
                :value="fontcolorvalue"
                :change="foreColorchange"
              ></ejs-colorpicker>
            </div>
          </div>
        </div>

        <div class="row sb-child-row">
          <div class="col-xs-6 top barcode-panel-left">Error Correction Level</div>
          <div class="col-xs-6 barcode-panel-left">
            <div style="padding-bottom: 8px">
              <ejs-dropdownlist
                ref="errorCorrection"
                id="errorCorrection"
                :dataSource="ErrorCorrectionSrc"
                :fields="fields"
                :popupWidth="150"
                :width="textPositionwidth"
                text="Auto"
                :index="0"
                :change="errorCorrectionChange"
              />
            </div>
          </div>
        </div>
        <div class="row sb-child-row">
          <div class="col-xs-6 top barcode-panel-left">Compaction Mode</div>
          <div class="col-xs-6 barcode-panel-left">
            <div style="padding-bottom: 8px">
              <ejs-dropdownlist
                ref="compactionMode"
                id="compactionMode"
                :dataSource="CompactionModeSrc"
                :fields="fields"
                :popupWidth="150"
                :width="textPositionwidth"
                value="Auto"
                :index="0"
                :change="compactionModeChange"
              />
            </div>
          </div>
        </div>
        <div class="row sb-child-row">
          <div class="col-xs-6 top barcode-panel-left">Row Height Ratio</div>
          <div class="col-xs-6 barcode-panel-left">
            <div style="padding-bottom: 8px">
              <ejs-numerictextbox
                id="rowHeightRatio"
                format="###.##"
                value="3"
                :step="1"
                :min="3"
                :max="10"
                :change="rowHeightRatiochange"
              ></ejs-numerictextbox>
            </div>
          </div>
        </div>
        <div class="row sb-child-row">
          <div class="col-xs-6 top barcode-panel-left">
            <ejs-button id="downloadButton" :onClick="onDownloadbuttonClick">Download</ejs-button>
          </div>
        </div>
      </div>
    </div>
    <div id="action-description">
      <p>
This sample demonstrates how to generate a PDF417 barcode for an inventory tag. The barcode encodes item details such as the SKU, category, batch number, serial number, storage location, quantity, received date, and availability status.
If the value or selected settings cannot produce a valid barcode, the generator's error message appears below the barcode.
      </p>
    </div>
    <div id="description">
      <p>Use the property panel to customize the barcode’s encoded value, dimensions, colors, error-correction level, compaction mode, row-height ratio, and display text. You can also show or hide the display text and enable or disable compact rendering to observe how each configuration affects the PDF417 barcode.</p>
      <br>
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
.column-style {
  display: table;
  height: 35px;
  padding-right: 4px;
  padding-left: 0px;
  width: calc((100% - 12px) / 3);
}

.row-header {
  font-size: 15px;
  font-weight: 500;
}

.labelstyle {
  padding-top: 10px;
  float: left;
  padding-right: 10px;
}

.propertystyle {
  padding-top: 22px;
  font-weight: 600;
  font-size: 15px;
}

.sb-child-row {
  margin-top: 8px;
}

.barcodecenter {
  margin-left: 14px;
  margin-right: 17px;
  margin-top: 14px;
  min-width: 280px;
  width: auto;
  border: 2px solid lightgray;
  min-height: 40%;
  padding-top: 35px;
}

.rightProperty {
  margin-top: 10px;
  width: 16.66666667%;
  float: left;
  position: relative;
  min-height: 1px;
  padding-right: 15px;
  padding-left: 15px;
}

.textProperty {
  width: 81%;
  padding-left: 0px;
  padding-right: 0;
  float: left;
  position: relative;
  min-height: 1px;
}

.sb-mobile-prop-pane .svgTextClass {
  width: 40px;
  padding-left: 24px;
}

.svgTextClass {
  width: 100px;
  float: left;
  position: relative;
  min-height: 1px;
  padding-right: 15px;
  padding-left: 15px;
}

.sb-mobile-prop-pane .rightProperty {
  padding-left: 2px;
}

.sb-mobile-prop-pane .textPropertyClass {
  padding-left: 30px;
}

.sb-mobile-prop-pane .textProperty {
  padding-left: 30px;
  width: 77%;
}

.textPropertyClass {
  width: 83.33333333%;
  float: left;
  padding-left: 0px;
  position: relative;
  min-height: 1px;
  padding-right: 15px;
}

.allowedText {
  margin-left: 14px;
  margin-right: 17px;
  margin-top: 14px;
  width: auto;
  height: auto;
}

.errorMessage {
  margin-left: 14px;
  margin-right: 17px;
  margin-top: 14px;
  width: auto;
  height: auto;
  color: #d9534f;
  background: #fce8e6;
  padding: 8px 10px;
  border-radius: 4px;
  font-size: 13px;
  font-weight: 600;
}

.symbol-info {
  margin: 12px 0 0;
  width: 100%;
  min-height: 20px;
  font-size: 13px;
  font-weight: 600;
  text-align: center;
}

.barcode-panel-left {
  padding-left: 0px;
}

.pdf417-centercontrol {
  margin: auto;
  height: 300px;
  width: 400px;
}

</style>


<script>
import { CheckBoxComponent, ButtonComponent } from "@syncfusion/ej2-vue-buttons";
import { PDF417GeneratorComponent, PDF417ErrorCorrectionLevel } from "@syncfusion/ej2-vue-barcode-generator";
import {
  NumericTextBoxComponent,
  TextBoxComponent,
  ColorPickerComponent
} from "@syncfusion/ej2-vue-inputs";
import { DropDownListComponent } from "@syncfusion/ej2-vue-dropdowns";

let barCodeInstance;

let errorCorrectionLevelSource = [
  { value: "Auto", text: "Auto" },
  { value: "Level0", text: "Level 0" },
  { value: "Level1", text: "Level 1" },
  { value: "Level2", text: "Level 2" },
  { value: "Level3", text: "Level 3" },
  { value: "Level4", text: "Level 4" },
  { value: "Level5", text: "Level 5" },
  { value: "Level6", text: "Level 6" },
  { value: "Level7", text: "Level 7" },
  { value: "Level8", text: "Level 8" }
];

let compactionModeSource = [
  { value: "Auto", text: "Auto" },
  { value: "Text", text: "Text" },
  { value: "Numeric", text: "Numeric" },
  { value: "Byte", text: "Byte" }
];

let xDimensionValue = 2;
let sizeModeData = [
  { value: "Fit", text: "Fit" },
  { value: "XDimension", text: "XDimension" }
];

export default {
  components: {
    'ejs-numerictextbox': NumericTextBoxComponent,
    'ejs-pdf417generator': PDF417GeneratorComponent,
    'ejs-checkbox': CheckBoxComponent,
    'ejs-colorpicker': ColorPickerComponent,
    'ejs-textbox': TextBoxComponent,
    'ejs-dropdownlist': DropDownListComponent,
    'ejs-button': ButtonComponent
  },
  data: function() {
    return {
      width: 400,
      height: 300,
      errorMessage: "",
      symbolInfoText: "",
      mode: "SVG",
      displaytext: { text: "Inventory Tag", visibility: true },
      value: "INV|SKU=ITEM-001245|ITEM=BARCODE_SCANNER|CATEGORY=ELECTRONICS|BATCH=B20261008|SERIAL=SN004582|LOCATION=WAREHOUSE-A3-RACK-07|QUANTITY=25|RECEIVED=2026-10-08|STATUS=AVAILABLE",
      errorCorrectionLevel: PDF417ErrorCorrectionLevel.Auto,
      compactionMode: "Auto",
      rowHeightRatio: 3,
      isCompact: false,
      bgcolorvalue: "#ffffff",
      fontcolorvalue: "#000000",
      textPositionwidth: "100%",
      fields: { value: "value", text: "text" },
      ErrorCorrectionSrc: errorCorrectionLevelSource,
      CompactionModeSrc: compactionModeSource,
      sizeModeSrc: sizeModeData,
      sizeModeFields: { value: "value", text: "text" },
    };
  },
  methods: {
    sizeModeChange(args) {
      barCodeInstance.setProperties({
        sizeMode: args.value,
        xDimension: xDimensionValue
      });
      barCodeInstance.refresh();
      this.showSymbol();
    },
    xDimensionChange(args) {
      if (args.value === null) {
        return;
      }
      xDimensionValue = Number(args.value);
      barCodeInstance.setProperties({ xDimension: xDimensionValue });
      barCodeInstance.refresh();
      this.showSymbol();
    },
    showInvalid(args) {
      this.errorMessage = args.message;
      this.symbolInfoText = "";
    },
    invalidInput(args) {
      this.showInvalid(args);
    },
    showSymbol() {
      var info = barCodeInstance.symbolInfo;
      this.errorMessage = "";
      this.symbolInfoText = info
        ? info.rows + " rows x " + info.columns + " columns, error correction level " +
          info.errorCorrectionLevel + "."
        : "";
    },
    refreshBarcode() {
      // Apply the pending changes in a single render and re-sync the display text with the symbol.
      barCodeInstance.dataBind();
      this.showSymbol();
    },
    clearErrorMessage() {
      this.errorMessage = "";
      this.symbolInfoText = "";
    },
    applyRowsAndColumns(rows, columns) {
      if (isNaN(rows) || isNaN(columns)) {
        return;
      }
      if (rows < 3 || rows > 90) {
        this.showInvalid({ message: "The number of rows must be between 3 and 90, and enough to hold the value." });
        return;
      }
      if (columns < 1 || columns > 30) {
        this.showInvalid({ message: "The number of columns must be between 1 and 30." });
        return;
      }
      if (rows * columns > 928) {
        this.showInvalid({ message: "Rows x columns must not exceed 928 codewords." });
        return;
      }
      barCodeInstance.setProperties({ rows: rows, columns: columns });
      this.refreshBarcode();
    },
    rowschange(args) {
      var columns = this.$refs.columns ? this.$refs.columns.ej2Instances.value : 0;
      this.applyRowsAndColumns(args.value, columns);
    },
    columnschange(args) {
      var rows = this.$refs.rows ? this.$refs.rows.ej2Instances.value : 0;
      this.applyRowsAndColumns(rows, args.value);
    },
    textboxchange(args) {
      barCodeInstance.value = args.value;
      this.showSymbol();
    },
    widthchange(args) {
      barCodeInstance.width = args.value.toString();
      this.showSymbol();
    },
    heightchange(args) {
      barCodeInstance.height = args.value.toString();
      this.showSymbol();
    },
    textVisibilitychange(args) {
      barCodeInstance.displayText.visibility = args.checked;
      this.showSymbol();
    },
    bgColorchange(args) {
      barCodeInstance.backgroundColor = args.currentValue.hex;
      this.showSymbol();
    },
    foreColorchange(args) {
      barCodeInstance.foreColor = args.currentValue.hex;
      this.showSymbol();
    },
    rowHeightRatiochange(args) {
      barCodeInstance.rowHeightRatio = args.value;
      this.showSymbol();
    },
    errorCorrectionChange(args) {
      barCodeInstance.setProperties({ errorCorrectionLevel: PDF417ErrorCorrectionLevel[args.itemData.value] });
      this.refreshBarcode();
    },
    compactionModeChange(args) {
      barCodeInstance.compactionMode = args.itemData.value;
      this.showSymbol();
    },
    displayTextchange(args) {
      barCodeInstance.displayText.text = args.value.toString();
      this.showSymbol();
    },
    isCompactchange(args) {
      barCodeInstance.isCompact = args.checked;
      this.showSymbol();
    },
    onDownloadbuttonClick() {
      barCodeInstance.exportImage("PDF417", "PNG");
    }
  },
  mounted: function() {
    barCodeInstance = this.$refs.barcodeControl.ej2Instances;
    this.applyRowsAndColumns(this.$refs.rows.ej2Instances.value, this.$refs.columns.ej2Instances.value);
  }
};
</script>