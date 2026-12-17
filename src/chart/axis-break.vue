<template>
  <div class="control-section">
    <div class="col-md-8 control-section">
      <ejs-chart ref="chart" id="axis-break-chart" :theme="theme" :title="title" :subTitle="subTitle"
        :primaryXAxis="primaryXAxis" :primaryYAxis="primaryYAxis" :chartArea="chartArea"
        :legendSettings="legendSettings" :tooltip="tooltip" :width="width" :height="height" :load="load">
        <e-series-collection>
          <e-series :dataSource="seriesData" type="Column" name="Electricity generation" xName="country"
            yName="generation" :columnWidth="0.62" :cornerRadius="cornerRadius" :marker="marker">
          </e-series>
        </e-series-collection>
      </ejs-chart>
    </div>

    <div class="col-md-4 property-section">
      <table id="property" title="Properties" style="width: 100%">
        <tr style="height: 50px">
          <td style="width: 40%">
            <div>Enable</div>
          </td>
          <td style="width: 60%">
            <ejs-checkbox id="breakEnable" :checked="true" :change="enableChange"></ejs-checkbox>
          </td>
        </tr>
        <tr style="height: 50px">
          <td style="width: 40%">
            <div>Start</div>
          </td>
          <td style="width: 60%">
            <ejs-numerictextbox id="breakStart" :value="5000" :min="0" :max="10500" :step="500" format="n0"
              width="100%" :change="startChange"></ejs-numerictextbox>
          </td>
        </tr>
        <tr style="height: 50px">
          <td style="width: 40%">
            <div>End</div>
          </td>
          <td style="width: 60%">
            <ejs-numerictextbox id="breakEnd" :value="10000" :min="0" :max="10500" :step="500" format="n0"
              width="100%" :change="endChange"></ejs-numerictextbox>
          </td>
        </tr>
        <tr style="height: 50px">
          <td style="width: 40%">
            <div>Line Type</div>
          </td>
          <td style="width: 60%">
            <ejs-dropdownlist id="breakLineType" :dataSource="lineTypes" value="Wave" width="100%"
              :change="lineTypeChange"></ejs-dropdownlist>
          </td>
        </tr>
        <tr style="height: 50px">
          <td style="width: 40%">
            <div>Gap</div>
          </td>
          <td style="width: 60%">
            <input type="range" id="breakGap" value="14" min="4" max="40" step="2"
              @touchmove="gapChange" @pointermove="gapChange" @change="gapChange"
              autocomplete="off" style="width:100%" aria-label="Gap">
          </td>
        </tr>
        <tr style="height: 50px">
          <td style="width: 40%">
            <div>Fill</div>
          </td>
          <td style="width: 60%">
            <ejs-colorpicker id="breakFill" value="#CBD5E1" mode="Palette" :showButtons="false"
              :change="fillChange"></ejs-colorpicker>
          </td>
        </tr>
        <tr style="height: 50px">
          <td style="width: 40%">
            <div>Opacity</div>
          </td>
          <td style="width: 60%">
            <input type="range" id="breakOpacity" value="1" min="0" max="1" step="0.1"
              @touchmove="opacityChange" @pointermove="opacityChange" @change="opacityChange"
              autocomplete="off" style="width:100%" aria-label="Opacity">
          </td>
        </tr>
      </table>
    </div>

    <div id="action-description">
      <p>
        This sample demonstrates the axis break feature in a chart, which hides a range of axis values that contains no data points.
      </p>
    </div>

    <div id="description">
      <p>
        In this example, a break on the Y-axis hides the empty range between the United States (4,520 TWh of electricity in 2025) and China (10,583 TWh), preventing the nine smaller producers from being compressed at the bottom of the chart. An axis break only changes the visual representation of the axis and does not modify the underlying data. The China column crosses the break, while its data label continues to display the actual value. Use the properties panel to customize the axis break and observe the changes in the chart.
      </p>
      <p>
        Axis breaks are configured using the <code>breaks</code> collection of an axis. The <code>enable</code> property shows or hides the axis break, while the <code>start</code> and <code>end</code> properties define the range of axis values to hide. The <code>gap</code> property specifies the space, in pixels, between the two sections of the axis. The <code>lineType</code> property specifies the style of the break indicator and supports <code>Wave</code>, <code>ZigZag</code>, <code>Curve</code>, <code>Straight</code>, and <code>None</code>. The <code>amplitude</code> and <code>frequency</code> properties specify the height and number of waves or zigzags in the break indicator. The <code>fill</code>, <code>opacity</code>, and <code>border</code> properties customize the color, transparency, and outline of the break region.
      </p>
      <p>
        <code>Tooltip</code> is enabled in this example. To view the tooltip, hover over a data point or tap a data point on a touch-enabled device.
      </p>
      <p style="font-weight: 500"><b>Injecting Module</b></p>
      <p>
        Chart component features are segregated into individual feature-wise modules. To use the axis break feature, inject the <code>AxisBreak</code> module using the <code>provide: { chart: [AxisBreak] }</code> method. This sample also injects the <code>ColumnSeries</code>, <code>Category</code>, <code>DataLabel</code>, and <code>Tooltip</code> modules.
      </p>
      <p>
        More information on axis customization can be found in this
        <a target="_blank" href="https://help.syncfusion.com/chart-sdk/vue/charts/axis/axis-customization" aria-label="Navigate to the documentation for axis customization in Vue Chart control">documentation section</a>.
      </p>
    </div>
  </div>
</template>

<script>
import { Browser } from '@syncfusion/ej2-base';
import { CheckBoxComponent } from '@syncfusion/ej2-vue-buttons';
import { DropDownListComponent } from '@syncfusion/ej2-vue-dropdowns';
import { NumericTextBoxComponent, SliderComponent, ColorPickerComponent } from '@syncfusion/ej2-vue-inputs';
import {
  ChartComponent,
  SeriesDirective,
  SeriesCollectionDirective,
  ColumnSeries,
  AxisBreak,
  Category,
  DataLabel,
  Tooltip
} from '@syncfusion/ej2-vue-charts';
import { loadChartTheme } from './theme-color';

let theme = loadChartTheme();

export default {
  components: {
    'ejs-chart': ChartComponent,
    'e-series-collection': SeriesCollectionDirective,
    'e-series': SeriesDirective,
    'ejs-checkbox': CheckBoxComponent,
    'ejs-numerictextbox': NumericTextBoxComponent,
    'ejs-dropdownlist': DropDownListComponent,
    'ejs-slider': SliderComponent,
    'ejs-colorpicker': ColorPickerComponent
  },
  data: function () {
    return {
      theme: theme,
      seriesData: [
        { country: 'China', generation: 10583.36 },
        { country: 'United States', generation: 4519.79 },
        { country: 'India', generation: 2081.60 },
        { country: 'Russia', generation: 1192.79 },
        { country: 'Japan', generation: 1029.86 },
        { country: 'Brazil', generation: 750.53 },
        { country: 'Canada', generation: 652.44 },
        { country: 'South Korea', generation: 624.66 },
        { country: 'France', generation: 569.98 },
        { country: 'Germany', generation: 500.47 }
      ],
      primaryXAxis: {
        valueType: 'Category',
        majorGridLines: { width: 0 },
        majorTickLines: { width: 0 },
        labelIntersectAction: Browser.isDevice ? 'Rotate45' : 'Wrap'
      },
      primaryYAxis: {
        title: 'Electricity generation (TWh)',
        labelFormat: 'n0',
        lineStyle: { width: 0 },
        majorTickLines: { width: 0 },
        majorGridLines: { dashArray: '3,3' },
        breaks: [{
          enable: true, start: 5000, end: 10000, gap: 14, lineType: 'Wave', fill: '#CBD5E1', opacity: 1,
          border: { color: '#64748B', width: 1 }, amplitude: 4, frequency: 6
        }]
      },
      chartArea: { border: { width: 0 } },
      cornerRadius: { topLeft: 6, topRight: 6 },
      marker: {
        dataLabel: { visible: true, position: 'Outer', format: 'n0', font: { size: '11px', fontWeight: '600' } }
      },
      title: 'Top 10 Electricity Producers, 2025',
      subTitle: 'Source: Ember and Energy Institute – Statistical Review of World Energy, via Our World in Data',
      legendSettings: { visible: false },
      tooltip: { enable: true, header: '', format: '<b>${point.x}</b><br/>${point.y} TWh' },
      width: '100%',
      height: Browser.isDevice ? '340px' : '380px',
      lineTypes: ['Wave', 'ZigZag', 'Curve', 'Straight', 'None'],
      sliderTooltip: { isVisible: true, placement: 'Before' }
    };
  },
  provide: {
    chart: [ColumnSeries, AxisBreak, Category, DataLabel, Tooltip]
  },
  methods: {
    load: function (args) {
      loadChartTheme(args);
    },
    updateBreak: function (property, value) {
      let chart = this.$refs.chart.ej2Instances;
      chart.primaryYAxis.breaks[0][property] = value;
      chart.dataBind();
    },
    enableChange: function (args) {
      this.updateBreak('enable', args.checked);
    },
    startChange: function (args) {
      this.updateBreak('start', args.value);
    },
    endChange: function (args) {
      this.updateBreak('end', args.value);
    },
    lineTypeChange: function (args) {
      this.updateBreak('lineType', args.value);
    },
    gapChange: function (args) {
      let gap = +document.getElementById('breakGap').value;
      this.updateBreak('gap', gap);
    },
    fillChange: function (args) {
      this.updateBreak('fill', args.currentValue.hex);
    },
    opacityChange: function (args) {
      let opacity = +document.getElementById('breakOpacity').value;
      this.updateBreak('opacity', opacity);
    }
  }
};
</script>

<style>
#control-container {
  padding: 0px !important;
}
</style>
