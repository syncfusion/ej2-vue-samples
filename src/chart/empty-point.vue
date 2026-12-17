<template>
  <div>
    <div class="col-md-8 control-section sb-property-border">
      <ejs-chart ref="chart" style='display:block' :theme='theme' align='center' id='chartcontainer' :title='title' :subTitle='subTitle'
        :primaryXAxis='primaryXAxis' :primaryYAxis='primaryYAxis' :chartArea='chartArea' :tooltip='tooltip' :legendSettings='legendSettings'
        width='100%' :load='load' :axisLabelRender='axisLabelRender' :tooltipRender='tooltipRender'>
        <e-series-collection>
          <e-series :dataSource='seriesData' type='Column' xName='x' yName='y' name='Total medals'
            width=2.5 :marker='marker' :emptyPointSettings='emptyPointSettings'> </e-series>
        </e-series-collection>
      </ejs-chart>
    </div>
    <div>
      <div class="col-md-4 property-section">
        <table id="property" title="Properties" style="width: 100%">
          <tr style="height: 50px">
            <td>
              <div>Series Type
              </div>
            </td>
            <td>
              <div>
                <ejs-dropdownlist id='SelectSeriesType' :change='seriesTypeChange' :dataSource='typeData' index=0
                  :width='listwidth'></ejs-dropdownlist>
              </div>
            </td>
          </tr>
          <tr style="height: 50px">
            <td>
              <div>Missing Y Values
              </div>
            </td>
            <td>
              <div>
                <ejs-dropdownlist id='emptypointmode' :change='mode' :dataSource='emptydata' index=0
                  :width='listwidth'></ejs-dropdownlist>
              </div>
            </td>
          </tr>
          <tr style="height: 50px">
            <td>
              <div>Missing X Values
              </div>
            </td>
            <td>
              <div>
                <ejs-dropdownlist id='xvaluemode' :change='xMode' :dataSource='xmodedata' index=2
                  :width='listwidth'></ejs-dropdownlist>
              </div>
            </td>
          </tr>
          <tr style="height: 50px">
            <td>
              <div>Replacement X Value Text
              </div>
            </td>
            <td>
              <div>
                <ejs-textbox id='xvaluetext' ref='xtext' :value='defaultText' placeholder='Enter label text' :width='listwidth' :change='xText'
                  aria-label='Text shown for records without an X value'></ejs-textbox>
              </div>
            </td>
          </tr>
        </table>
      </div>
    </div>
  <div id="action-description">
<p>This sample shows how a Chart with a category axis handles missing values. Records whose X value is <code>null</code>, <code>undefined</code> or an empty string, and records whose Y value is <code>null</code> or <code>undefined</code>, are rendered as empty points according to <code>emptyPointSettings</code>.</p>
</div>
<div id="description">
<p>In this example, the medals won by leading nations at the Tokyo 2020 Olympic Games are plotted on a category axis. One record has no country name (X is <code>null</code>) and another has no medal count (Y is <code>null</code>). Use the property panel to choose how each kind of missing value is handled. The default empty point <code>mode</code> is Gap, and the default <code>xValueMode</code> is Show.</p>
<ul>
<li><a target="_blank" rel="noopener noreferrer" href="https://ej2.syncfusion.com/vue/documentation/api/chart/emptypointsettings/#mode" aria-label="emptyPointSettings mode API reference"><code>mode</code></a> (<code>emptyPointSettings.mode</code>) controls points with a missing Y value: <code>Gap</code>, <code>Drop</code>, <code>Average</code> or <code>Zero</code>.</li>
<li><code>xValueMode</code> controls points with a missing X value: <code>Gap</code> keeps a blank category slot and breaks the series, <code>Drop</code> removes the point and its slot, and <code>Show</code> plots the point under the label given in <code>xValueText</code>.</li>
<li><code>xValueText</code> is the text shown in the axis label, tooltip and data label when <code>xValueMode</code> is <code>Show</code>. Only this label is highlighted on the axis.</li>
</ul>
<p><code>xValueMode</code> and <code>xValueText</code> apply only to the Category axis. On Numeric, DateTime and Logarithmic axes, points with a missing X value are always dropped.</p>
<p><code>Tooltip</code> is enabled in this example. Hover a point, or tap it on touch enabled devices, to see its original values. A missing X or Y field is flagged in the tooltip.</p>

      <p>
          More information on the empty points can be found in this
          <a target="_blank" href="https://ej2.syncfusion.com/vue/documentation/chart/working-with-data/#empty-points" aria-label="Navigate to the documentation for Empty points in Vue Chart component">documentation section</a>.
      </p>
  </div>
  </div>

</template>
<style scoped>
.ep-callout { margin: 8px 24px 20px; padding-top: 14px; border-top: 1px solid var(--ep-line, #e5e7eb); }
.ep-callout-title { font-size: 12px; letter-spacing: 0.06em; text-transform: uppercase; color: var(--ep-muted, #6b7280); margin-bottom: 10px; }
.ep-pills { display: flex; flex-wrap: wrap; gap: 10px; }
.ep-pill { display: inline-flex; align-items: center; gap: 10px; padding: 6px 14px; border-radius: 12px; font-size: 13px; background: var(--ep-tint, #fdecef); color: var(--ep-accent, #d81b60); }
.ep-pill code { font-family: ui-monospace, Consolas, monospace; color: inherit; background: transparent; padding: 0; }
.ep-pill b { color: var(--ep-text, #111827); }
</style>
<script>
import { Browser } from "@syncfusion/ej2-base";
import { DropDownListComponent } from '@syncfusion/ej2-vue-dropdowns';
import { TextBoxComponent } from '@syncfusion/ej2-vue-inputs';
import {
  ChartComponent,
  SeriesDirective,
  SeriesCollectionDirective,
  LineSeries,
  SplineSeries,
  BarSeries,
  AreaSeries,
  ColumnSeries,
  Category,
  Legend,
  DataLabel,
  Tooltip
} from "@syncfusion/ej2-vue-charts";

import { loadChartTheme } from "./theme-color";
let theme = loadChartTheme();
/**
 * Theme-aware colours for the sample. Resolved from the active chart theme inside the chart's load event,
 * so the series, labels, tooltip and axes follow every theme switch (light, dark and high contrast).
 */
var emptyPointAccent = '#D81B60';

var getEmptyPointPalette = function (theme) {
    var name = (theme || '').toLowerCase();
    var contrast = name.indexOf('contrast') > -1;
    var dark = contrast || name.indexOf('dark') > -1;
    // [series light, series dark, empty-point light, empty-point dark, missing label light, missing label dark]
    var accents = {
        material3: ['#6200EE', '#BB86FC', '#FF9800', '#FFB74D', '#D81B60', '#FF5C8D'],
        tailwind: ['#4F46E5', '#818CF8', '#F59E0B', '#FCD34D', '#E11D48', '#FB7185'],
        fluent2: ['#7C3AED', '#A78BFA', '#0EA5A4', '#2DD4BF', '#D13438', '#FF6B6B'],
        bootstrap5: ['#FD7E14', '#FFA94D', '#6F42C1', '#B197FC', '#DC3545', '#FF6B7A'],
        highcontrast: ['#00E5FF', '#00E5FF', '#FFEA00', '#FFEA00', '#FF4081', '#FF4081']
    };
    var key = contrast ? 'highcontrast' : ['tailwind', 'fluent2', 'bootstrap5'].filter(function (k) { return name.indexOf(k) === 0; })[0] || 'material3';
    var c = accents[key];
    var i = dark ? 1 : 0;
    return {
        series: c[i], empty: c[2 + i], accent: c[4 + i],
        text: contrast ? '#FFFFFF' : dark ? '#F3F4F6' : '#1F2937', muted: contrast ? '#FFFFFF' : dark ? '#9CA3AF' : '#6B7280',
        grid: contrast ? '#6B7280' : dark ? '#374151' : '#E5E7EB',
        tipFill: contrast ? '#FFFFFF' : dark ? '#F9FAFB' : '#111827', tipText: contrast || dark ? '#111827' : '#FFFFFF'
    };
};

var applyEmptyPointTheme = function (chart) {
    var p = getEmptyPointPalette(chart.theme);
    var label = { color: p.muted, fontFamily: 'inherit', size: '12px' };
    emptyPointAccent = p.accent;
    chart.background = 'transparent';
    chart.titleStyle = { color: p.text, fontWeight: '600', size: '16px', fontFamily: 'inherit' };
    chart.subTitleStyle = { color: p.muted, size: '12px', fontFamily: 'inherit' };
    chart.chartArea.border.width = 0;
    chart.primaryXAxis.labelStyle = label;
    chart.primaryXAxis.lineStyle = { width: 1, color: p.grid };
    chart.primaryYAxis.labelStyle = label;
    chart.primaryYAxis.titleStyle = { color: p.muted, fontWeight: '500', size: '12px', fontFamily: 'inherit' };
    chart.primaryYAxis.majorGridLines = { width: 1, color: p.grid, dashArray: '3,3' };
    chart.tooltip.fill = p.tipFill;
    chart.tooltip.border = { width: 0 };
    chart.tooltip.textStyle = { color: p.tipText, size: '12px', fontFamily: 'inherit' };
    chart.tooltip.headerTextStyle = { color: p.tipText, fontWeight: '600', size: '12px', fontFamily: 'inherit' };
    var series = chart.series[0];
    series.fill = p.series;
    series.emptyPointSettings.fill = p.empty;
    series.emptyPointSettings.border = { width: 2, color: p.empty };
};

// Adds the original record values to the tooltip and flags the missing X or Y field.
var describeValue = function (value) { return value === null ? 'null' : value === undefined ? 'undefined' : value === '' ? '"" (empty string)' : String(value); };
var describeMissingPoint = function (args) {
    var raw = args.data && args.data.rawData;
    if (!raw) { return; }
    var missingX = raw.x === null || raw.x === undefined || raw.x === '';
    var missingY = raw.y === null || raw.y === undefined;
    if (missingX) { args.headerText = args.headerText + ' (X = ' + describeValue(raw.x) + ')'; }
    args.text = 'Total medals: <b>' + describeValue(raw.y) + '</b>' + (missingY ? ' (missing Y)' : '');
};

// Highlights only the label of the record whose X value is missing (the xValueText replacement) on the category axis.
var highlightMissingXLabel = function (args) {
    var settings = args.axis.series[0].emptyPointSettings;
    if (args.axis.name === 'primaryXAxis' && settings.xValueMode === 'Show' && settings.xValueText && args.text === settings.xValueText) {
        args.labelStyle.color = emptyPointAccent;
        args.labelStyle.fontWeight = '700';
    }
};

const defaultText = 'Unknown country';

export default {
  components: {
    'ejs-chart': ChartComponent,
    'e-series-collection': SeriesCollectionDirective,
    'e-series': SeriesDirective,
    'ejs-dropdownlist': DropDownListComponent,
    'ejs-textbox': TextBoxComponent
  },
  data: function () {
    return {
      theme: theme,
      defaultText: defaultText,
      seriesData: [
        { x: 'United States', y: 113 },
        { x: 'China', y: 89 },
        { x: 'Japan', y: 58 },
        { x: null, y: 64 },
        { x: 'ROC', y: 71 },
        { x: 'Australia', y: 46 },
        { x: 'Netherlands', y: null },
        { x: 'France', y: 33 },
        { x: 'Germany', y: 37 },
        { x: 'Italy', y: 40 }
    ],

      //Initializing Primary X Axis
      primaryXAxis: {
        valueType: 'Category', majorGridLines: { width: 0 }, majorTickLines: { width: 0 },
        labelIntersectAction: Browser.isDevice ? 'Rotate45WithTrim' : 'Trim', edgeLabelPlacement: 'Shift'
      },

      //Initializing Primary Y Axis
      primaryYAxis: {
        title: 'Total medals', minimum: 0, maximum: 120, interval: 20,
        lineStyle: { width: 0 }, majorTickLines: { width: 0 }
      },
      chartArea: { border: { width: 0 } },
      marker: { visible: false, width: 7, height: 7, isFilled: true, dataLabel: { visible: true, position: 'Outer' } },
      emptyPointSettings: {
        mode: 'Gap', xValueMode: 'Show', xValueText: defaultText,
        fill: '#EF4444', border: { width: 2, color: '#EF4444' }
      },
      tooltip: {
        enable: true, header: '${point.x}', format: 'Total medals: <b>${point.y}</b>'
      },
      legendSettings: { visible: false },
      typeData: ['Column', 'Bar', 'Area', 'Line', 'Spline'],
      emptydata: ['Gap', 'Drop', 'Average', 'Zero'],
      xmodedata: ['Gap', 'Drop', 'Show'],
      listwidth: '100%',
      title: "Tokyo 2020 Olympic medal table",
      subTitle: "Total medals won by leading nations, including records with a missing country name or medal count."
    };
  },
  provide: {
    chart: [LineSeries, SplineSeries, BarSeries, AreaSeries, ColumnSeries, Category, Legend, DataLabel, Tooltip]
  },
  methods: {
    axisLabelRender: function (args) {
      highlightMissingXLabel(args);
    },
    tooltipRender: function (args) {
      describeMissingPoint(args);
    },
    load: function (args) {
      loadChartTheme(args);
      applyEmptyPointTheme(args.chart);
    },
    seriesTypeChange: function (args) {
      const chart = this.$refs.chart.ej2Instances;
      chart.series[0].type = args.value;
      chart.series[0].opacity = args.value === 'Area' ? 0.6 : 1;
      chart.series[0].marker.visible = args.value !== 'Column' && args.value !== 'Bar';
      chart.refresh();
    },
    mode: function (args) {
      this.$refs.chart.ej2Instances.series[0].emptyPointSettings.mode = args.value;
      this.$refs.chart.ej2Instances.refresh();
    },
    xMode: function (args) {
      this.$refs.chart.ej2Instances.series[0].emptyPointSettings.xValueMode = args.value;
      this.$refs.xtext.ej2Instances.enabled = args.value === 'Show';
      this.$refs.chart.ej2Instances.refresh();
    },
    xText: function (args) {
      this.$refs.chart.ej2Instances.series[0].emptyPointSettings.xValueText = args.value ? args.value.trim() : '';
      this.$refs.chart.ej2Instances.refresh();
    }
  }
};
</script>
