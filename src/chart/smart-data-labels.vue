<template>
  <div>
    <div class="col-md-8 control-section">
      <div class="csl-shell">
        <div id="container" ref="container"></div>
        <p id="csl-count" class="csl-count">{{ countText }}</p>
      </div>
    </div>
    <div class="col-md-4 property-section">
      <table id="property" title="Properties" style="width: 100%">
        <tr style="height: 50px">
          <td style="width: 55%">
            <div id="csl-smart-label">Smart Labels:</div>
          </td>
          <td style="width: 45%">
            <ejs-switch id="csl-smart" :checked="true" :change="smartChange" aria-labelledby="csl-smart-label"></ejs-switch>
          </td>
        </tr>
        <tr style="height: 50px">
          <td style="width: 55%">
            <div id="csl-overlap-label">Series Overlap:</div>
          </td>
          <td style="width: 45%">
            <ejs-dropdownlist id="csl-overlap" width="100%" :dataSource="overlapList" :fields="listFields" :index="1" :change="overlapChange" aria-labelledby="csl-overlap-label"></ejs-dropdownlist>
          </td>
        </tr>
        <tr style="height: 50px">
          <td style="width: 55%">
            <div id="csl-pointer-label">Pointer Shape:</div>
          </td>
          <td style="width: 45%">
            <ejs-dropdownlist id="csl-pointer" width="100%" :dataSource="pointerList" :fields="listFields" :index="0" :change="pointerChange" aria-labelledby="csl-pointer-label"></ejs-dropdownlist>
          </td>
        </tr>
        <tr style="height: 50px">
          <td style="width: 55%">
            <div id="csl-duplicates-label">Show Duplicate Labels:</div>
          </td>
          <td style="width: 45%">
            <ejs-switch id="csl-duplicates" :checked="false" :change="duplicatesChange" aria-labelledby="csl-duplicates-label"></ejs-switch>
          </td>
        </tr>
        <tr style="height: 60px">
          <td style="width: 55%">
            <div id="csl-opacity-label">Connector Opacity:</div>
          </td>
          <td style="width: 45%">
            <input type="range" id="csl-opacity" value="0.5" min="0.1" max="1" step="0.1"
              @touchmove="opacityChange" @pointermove="opacityChange" @change="opacityChange"
              autocomplete="off" style="width:100%" aria-labelledby="csl-opacity-label">
          </td>
        </tr>
      </table>
    </div>

    <div id="action-description">
      <p>
        This sample tracks solar's share of electricity generation with Our World in Data figures. It demonstrates
        smart data labels, which keep labels readable where several countries' lines converge, on an Area series.
      </p>
    </div>
    <div id="description">
      <p>
        China, India, Japan, Brazil and the United Kingdom are shown by default; select World, the United States,
        Germany or Australia in the legend to add them. As their values converge, their labels compete for the same space.
        Setting <code>enableSmartLabels</code> on the chart checks every label against the other labels, markers, series
        shapes and chart bounds, and moves an overlapping label to free space with a connector line back to its point. Turn
        <b>Smart labels</b> off to compare.
      </p>
      <p>
        Each series sets <code>marker.dataLabel.smartLabelSettings</code>. <code>seriesOverlapAction</code> set to
        <code>Hide</code> hides a label only when no free position avoids the series elements.
        <code>pointerShape</code> and <code>connectorLineStyle.opacity</code> style the connector. <code>showDuplicateLabels</code> set to
        <code>false</code> keeps one label when two series share a point and the label text; add World and the United
        States from the legend, whose shares match in several years, and switch <b>Show duplicate labels</b> to compare.
      </p>
      <p>
        Figures come from Our World in Data, based on Ember and the Energy Institute (CC BY 4.0), and are bundled with the sample so it works offline.
      </p>
      <p style="font-weight: 500"><b>Injecting Module</b></p>
      <p>
        Chart component features are segregated into individual feature-wise modules. To use data labels, inject the
        <code>DataLabel</code> module using the <code>Chart.Inject(DataLabel)</code> method.
      </p>
      <p>
        More information on data labels can be found in this
        <a target="_blank" href="https://ej2.syncfusion.com/vue/documentation/chart/data-labels"
          aria-label="Navigate to the documentation for Data Labels in Vue Chart control">documentation section</a>.
      </p>
    </div>
  </div>
</template>

<script>
import { Chart, LineSeries, Category, DataLabel, Legend, Tooltip, Highlight } from '@syncfusion/ej2-charts';
import { DropDownListComponent } from '@syncfusion/ej2-vue-dropdowns';
import { SwitchComponent } from '@syncfusion/ej2-vue-buttons';
import { Browser } from '@syncfusion/ej2-base';
import { loadChartTheme } from './theme-color';

Chart.Inject(LineSeries, Category, DataLabel, Legend, Tooltip, Highlight);

const FIRST_YEAR = 2015;

const ECONOMIES = [
  { name: 'China', shape: 'Diamond', visible: true },
  { name: 'India', shape: 'Rectangle', visible: true },
  { name: 'Japan', shape: 'Pentagon', visible: true },
  { name: 'Brazil', shape: 'InvertedTriangle', visible: true },
  { name: 'United Kingdom', shape: 'Diamond', visible: true }
];

const SOLAR_SHARE_DATA = {
  Brazil: [0, 0, 0.1, 0.6, 1.1, 1.7, 2.6, 4.4, 7.2, 9.6, 11.8],
  China: [0.7, 1.1, 1.8, 2.5, 3, 3.4, 3.8, 4.8, 6.2, 8.3, 11.1],
  India: [0.5, 0.9, 1.5, 2.4, 2.3, 3.4, 3.9, 5.3, 6, 7, 9.4],
  Japan: [3.4, 4.1, 5, 5.7, 6.4, 7.5, 8.1, 8.8, 9.6, 9.5, 9.8],
  'United Kingdom': [2.2, 3.1, 3.4, 3.8, 3.8, 4, 3.9, 4.1, 4.7, 5.2, 6.6]
};

export default {
  components: {
    'ejs-switch': SwitchComponent,
    'ejs-dropdownlist': DropDownListComponent
  },
  data: function () {
    return {
      countText: '',
      listFields: { text: 'text', value: 'value' },
      overlapList: [{ text: 'Hide', value: 'Hide' }, { text: 'None', value: 'None' }],
      pointerList: [{ text: 'Arrow', value: 'Arrow' }, { text: 'None', value: 'None' }]
    };
  },
  mounted: function () {
    this.unmounted = false;
    this.chart = null;
    this.overlapAction = 'None';
    this.pointerShape = 'Arrow';
    this.connectorOpacity = 0.5;
    this.visibility = {};
    ECONOMIES.forEach((e) => { this.visibility[e.name] = e.visible; });

    this.buildChart();
  },
  beforeUnmount: function () {
    this.unmounted = true;
    if (this.chart && !this.chart.isDestroyed) {
      this.chart.destroy();
      this.chart = null;
    }
  },
  methods: {
    buildSeries: function (animate) {
      const container = this.$refs.container;
      const compact = Browser.isDevice || (container && container.offsetWidth < 600);
      const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      return ECONOMIES.map((e) => ({
        type: 'Line',
        name: e.name,
        xName: 'x',
        yName: 'y',
        dataSource: SOLAR_SHARE_DATA[e.name].map((y, i) => ({ x: String(FIRST_YEAR + i), y: y })),
        visible: this.visibility[e.name],
        width: 2,
        animation: { enable: animate && !reduceMotion },
        legendShape: 'SeriesType',
        marker: {
          visible: true,
          width: 8,
          height: 8,
          shape: e.shape,
          isFilled: true,
          dataLabel: {
            visible: true,
            format: 'n1',
            position: 'Top',
            font: { size: compact ? '9px' : '11px', fontWeight: '600' },
            smartLabelSettings: {
              seriesOverlapAction: this.overlapAction,
              pointerShape: this.pointerShape,
              connectorLineStyle: { opacity: this.connectorOpacity }
            }
          }
        }
      }));
    },
    redraw: function () {
      if (!this.chart || this.chart.isDestroyed) { return; }
      this.chart.series = this.buildSeries(false);
      this.chart.refresh();
    },
    buildChart: function () {
      const container = this.$refs.container;
      const compact = Browser.isDevice || (container && container.offsetWidth < 600);

      this.chart = new Chart({
        title: 'Solar’s Share of Electricity Generation',
        subTitle: 'Source: Ember, Yearly Electricity Data (2015 - 2025)',
        titleStyle: { fontWeight: '600', size: compact ? '14px' : '16px' },
        subTitleStyle: { size: compact ? '11px' : '12px' },
        primaryXAxis: { valueType: 'Category', majorGridLines: { width: 0 }, majorTickLines: { width: 0 } },
        primaryYAxis: {
          minimum: 0,
          labelFormat: '{value}%',
          title: 'Share of generation',
          rangePadding: 'Round',
          lineStyle: { width: 0 },
          majorTickLines: { width: 0 },
          majorGridLines: { dashArray: '4,4' }
        },
        chartArea: { border: { width: 0 } },
        series: this.buildSeries(true),
        enableSmartLabels: true,
        showDuplicateLabels: false,
        legendSettings: { visible: true, position: 'Top', enableHighlight: true, toggleVisibility: true },
        tooltip: { enable: true, shared: true, header: '<b>${point.x}</b>', format: '${series.name}: <b>${point.y}</b>' },
        height: compact ? '460px' : '540px',
        textRender: (args) => { args.text = args.text + '%'; },
        legendClick: (args) => {
          this.visibility[args.series.name] = !args.series.visible;
        },
        load: (args) => { loadChartTheme(args); },
        loaded: () => {
          if (this.unmounted || !this.$refs.container) { return; }
          const visibleSeries = ECONOMIES.filter((e) => this.visibility[e.name]).length;
          const labels = this.$refs.container.querySelectorAll('[id*="_Text_"]').length;
          this.countText = labels + ' of ' + visibleSeries * SOLAR_SHARE_DATA.China.length + ' labels placed for ' +
            visibleSeries + ' economies';
        }
      });
      this.chart.appendTo(container);
    },
    smartChange: function (args) {
      if (this.chart && !this.chart.isDestroyed) {
        this.chart.enableSmartLabels = args.checked;
        this.redraw();
      }
    },
    overlapChange: function (args) {
      this.overlapAction = args.value;
      this.redraw();
    },
    pointerChange: function (args) {
      this.pointerShape = args.value;
      this.redraw();
    },
    duplicatesChange: function (args) {
      if (this.chart && !this.chart.isDestroyed) {
        this.chart.showDuplicateLabels = args.checked;
        this.redraw();
      }
    },
    opacityChange: function (args) {
      const value = +document.getElementById('csl-opacity').value;
      if (this.connectorOpacity === value) { return; }
      this.connectorOpacity = value;
      this.redraw();
    }
  }
};
</script>

<style>
.csl-shell {
  padding: 4px 8px 0;
}

.csl-count {
  margin: 4px 0 8px;
  font-size: 12px;
  opacity: .75;
  min-height: 1.5em;
}
</style>
