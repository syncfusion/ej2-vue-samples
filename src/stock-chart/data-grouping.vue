<template>
  <div>
    <div class="col-md-9 control-section">
      <div class="dg-chart-wrap">
        <ejs-stockchart
          ref="stockChart"
          id="dg-container"
          style="display:block"
          title="NOVA/USD Price History"
          :border="border"
          :chartArea="chartArea"
          :primaryXAxis="primaryXAxis"
          :primaryYAxis="primaryYAxis"
          :enablePeriodSelector="false"
          :enableSelector="false"
          :tooltip="tooltip"
          :crosshair="crosshair"
          :zoomSettings="zoomSettings"
          :seriesType="seriesType"
          :indicatorType="indicatorType"
          :trendlineType="trendlineType"
          :theme="theme"
          :load="load"
        >
          <e-stockchart-series-collection>
            <e-stockchart-series
              :dataSource="seriesData"
              type="Candle"
              xName="x"
              open="open"
              high="high"
              low="low"
              close="close"
              yName="close"
              :enableSolidCandles="true"
              :dataGrouping="dataGrouping"
            ></e-stockchart-series>
          </e-stockchart-series-collection>
        </ejs-stockchart>
        <div class="dg-info" aria-live="polite">
          <span class="dg-chip">Interval {{ intervalText.toLowerCase() }}</span>
          <span>{{ totalBars }} bars aggregated from {{ hourlyCount }} hourly points</span>
          <span aria-hidden="true">&nbsp;&nbsp;</span>
          <span class="dg-chip">Range {{ rangeText }}</span>
          <span>{{ windowText }}, {{ viewBars }} bars in view</span>
        </div>
      </div>
    </div>
    <br />
    <div class="col-md-3 property-section">
      <div class="dg-sidebar">
        <div class="dg-heading">
          <strong>NOVA/USD market data</strong>
          <span>26,280 hourly candles, grouped on the fly</span>
        </div>
        <div class="dg-field">
          <label for="dg-range">Range</label>
          <ejs-dropdownlist
            id="dg-range"
            :dataSource="rangeSource"
            :fields="dropDownFields"
            :value="rangeText"
            width="100%"
            popupHeight="260px"
            :change="onRangeChange"
          ></ejs-dropdownlist>
        </div>
        <div class="dg-field">
          <label for="dg-interval">Interval</label>
          <ejs-dropdownlist
            id="dg-interval"
            :dataSource="intervalSource"
            :fields="dropDownFields"
            :value="intervalText"
            width="100%"
            popupHeight="260px"
            :change="onIntervalChange"
          ></ejs-dropdownlist>
        </div>
      </div>
    </div>
    <div id="action-description">
      <p>
        This sample groups 26,280 hourly OHLC points (three years) into candles. Choose an interval and a range
        independently; the chart always shows the selected range with the selected candle interval.
      </p>
    </div>
    <div id="description">
      <p>
        The stock chart uses the series <code>dataGrouping</code> settings to aggregate the raw hourly data into 1H, 4H, 12H, 1D, 1W or 1M
        candles. Each group takes the first open, highest high, lowest low and last close of its hourly points. The
        <code>units</code> option restricts grouping to the selected interval, and <code>forced</code> applies it even
        when the points would fit in the plot area.
      </p>
      <p>
        The <b>Range</b> drop-down limits the data to 5D, 1M, 3M, 6M, 1Y or All.
        The period selector is disabled with <code>enablePeriodSelector</code>, so the drop-downs are the only range controls.
        Tooltip, crosshair and zooming (selection, mouse wheel, pinch and pan) are enabled.
      </p>
      <br />
      <p style="font-weight: 500"><b>Injecting Module</b></p>
      <p>
        Inject <code>DateTime</code>, <code>CandleSeries</code>, <code>Tooltip</code>, <code>Crosshair</code>, <code>Zoom</code> and
        <code>DataGrouping</code> using <code>provide: { stockChart: [DateTime, CandleSeries, Tooltip, Crosshair, Zoom, DataGrouping] }</code> method.
      </p>
    </div>
  </div>
</template>

<style scoped>
.property-section {
  display: flex;
  justify-content: flex-end;
}
.dg-chart-wrap { display: flex; flex-direction: column; }
#dg-container { min-height: 420px; }
.dg-info {
  margin: 8px 0 0; padding: 10px 16px; border-left: 4px solid #4f46e5; border-radius: 6px;
  background: rgba(79, 70, 229, 0.08); font-size: 14px; line-height: 1.9;
}
.dg-chip {
  display: inline-block; padding: 1px 10px; margin-right: 4px; border-radius: 10px; background: #4f46e5;
  color: #fff; font-size: 12px; font-weight: 600; text-transform: uppercase;
}
.dg-sidebar {
  width: 100%; max-width: 340px; display: flex; flex-direction: column; gap: 16px; padding: 16px;
  border: 1px solid rgba(128, 128, 128, 0.3); border-radius: 10px;
  background: linear-gradient(180deg, rgba(79, 70, 229, 0.08), rgba(79, 70, 229, 0.02));
}
.dg-heading { display: flex; flex-direction: column; gap: 2px; padding-bottom: 10px; border-bottom: 1px solid rgba(128, 128, 128, 0.2); }
.dg-heading strong { font-size: 15px; }
.dg-heading span { font-size: 12px; opacity: 0.7; }
.dg-field { display: flex; flex-direction: column; gap: 6px; }
.dg-field label { font-size: 12px; font-weight: 600; letter-spacing: 0.05em; text-transform: uppercase; opacity: 0.75; margin: 0; }
</style>

<script>
import {
  StockChartComponent,
  StockChartSeriesCollectionDirective,
  StockChartSeriesDirective,
  DateTime,
  CandleSeries,
  Tooltip,
  Crosshair,
  Zoom,
  DataGrouping
} from "@syncfusion/ej2-vue-charts";
import { DropDownListComponent } from "@syncfusion/ej2-vue-dropdowns";
import { loadStockChartTheme } from "./theme-color";

const HOUR_MS = 3600000;
const DAY_MS = 24 * HOUR_MS;
const TOTAL_POINTS = 26280; // 3 years x 365 days x 24 hours

const intervals = [
  { text: "1H", label: "1 Hour", type: "Hours", multiple: 1 },
  { text: "4H", label: "4 Hours", type: "Hours", multiple: 4 },
  { text: "12H", label: "12 Hours", type: "Hours", multiple: 12 },
  { text: "1D", label: "1 Day", type: "Days", multiple: 1 },
  { text: "1W", label: "1 Week", type: "Weeks", multiple: 1 },
  { text: "1M", label: "1 Month", type: "Months", multiple: 1 }
];

// 'days' is the length of the window that ends at the last data point. 0 means the whole data set.
const ranges = [
  { text: "5D", label: "5 Days", days: 5 },
  { text: "1M", label: "1 Month", days: 30 },
  { text: "3M", label: "3 Months", days: 91 },
  { text: "6M", label: "6 Months", days: 182 },
  { text: "1Y", label: "1 Year", days: 365 },
  { text: "All", label: "All", days: 0 }
];

function round(value) {
  return Math.round(value * 100) / 100;
}

/**
 * Generates deterministic hourly OHLC data (no random values between page loads).
 * The first bar is 2022-01-02 00:00 and the last bar is 2024-12-31 23:00.
 */
function generateHourlyData() {
  const data = [];
  const start = new Date(2022, 0, 2).getTime();
  let seed = 20220102;
  const random = () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  // Smooth market cycles plus a mean-reverting random walk keep the price in a realistic band.
  const target = (i) =>
    150 + 35 * Math.sin(i / 3600) + 15 * Math.sin(i / 640) + i * 0.0009;
  let deviation = 0;
  let price = target(0);
  for (let i = 0; i < TOTAL_POINTS; i++) {
    const open = price;
    deviation = deviation * 0.985 + (random() - 0.5) * 2.4;
    const close = Math.max(5, target(i + 1) + deviation);
    const high = Math.max(open, close) * (1 + random() * 0.004);
    const low = Math.min(open, close) * (1 - random() * 0.004);
    data.push({
      x: new Date(start + i * HOUR_MS),
      open: round(open),
      high: round(high),
      low: round(low),
      close: round(close)
    });
    price = close;
  }
  return data;
}

/** Start of the data-grouping bucket (browser local time, weeks start on Sunday) the date belongs to. */
function bucketStart(date, interval) {
  const y = date.getFullYear();
  const m = date.getMonth();
  const d = date.getDate();
  switch (interval.type) {
    case "Hours":
      return new Date(y, m, d, Math.floor(date.getHours() / interval.multiple) * interval.multiple).getTime();
    case "Days":
      return new Date(y, m, d).getTime();
    case "Weeks":
      return new Date(y, m, d - date.getDay()).getTime();
    default:
      return new Date(y, m, 1).getTime();
  }
}

function countBars(data, interval) {
  let count = 0;
  let last = NaN;
  for (const bar of data) {
    const key = bucketStart(bar.x, interval);
    if (key !== last) {
      count++;
      last = key;
    }
  }
  return count;
}

function formatDate(date) {
  const pad = (n) => (n < 10 ? "0" : "") + n;
  return date.getFullYear() + "-" + pad(date.getMonth() + 1) + "-" + pad(date.getDate());
}

const hourlyData = Object.freeze(generateHourlyData());
const dataStart = hourlyData[0].x;
// Exclusive end of the data (the instant after the last hourly bar).
const dataEnd = new Date(hourlyData[hourlyData.length - 1].x.getTime() + HOUR_MS);
const totalBarsCache = {};

/** Returns the [from, to) window of the range, `to` being exclusive. */
function getWindow(range) {
  if (range.days === 0) {
    return { from: dataStart, to: dataEnd };
  }
  return { from: new Date(dataEnd.getTime() - range.days * DAY_MS), to: dataEnd };
}

function visibleData(range) {
  const win = getWindow(range);
  const from = win.from.getTime();
  const to = win.to.getTime();
  return hourlyData.filter((bar) => bar.x.getTime() >= from && bar.x.getTime() < to);
}

function groupingSettings(interval) {
  return {
    enabled: true,
    // Always group, using exactly the selected interval instead of a size picked from the plot width.
    forced: true,
    // A tiny pixel width keeps the plot-width capacity larger than any bar count, so the single unit below is always used.
    groupPixelWidth: 0.001,
    approximation: "Ohlc",
    units: [{ intervalType: interval.type, intervals: [interval.multiple] }]
  };
}

function totalBarsFor(interval) {
  if (totalBarsCache[interval.text] === undefined) {
    totalBarsCache[interval.text] = countBars(hourlyData, interval);
  }
  return totalBarsCache[interval.text];
}

export default {
  name: "DataGroupingChart",
  components: {
    "ejs-stockchart": StockChartComponent,
    "e-stockchart-series-collection": StockChartSeriesCollectionDirective,
    "e-stockchart-series": StockChartSeriesDirective,
    "ejs-dropdownlist": DropDownListComponent
  },
  provide: {
    stockChart: [DateTime, CandleSeries, Tooltip, Crosshair, Zoom, DataGrouping]
  },
  data() {
    const interval = intervals[3];
    const range = ranges[1];
    const inView = visibleData(range);
    const win = getWindow(range);
    return {
      selectedInterval: interval,
      selectedRange: range,
      seriesData: Object.freeze(inView),
      dataGrouping: groupingSettings(interval),
      theme: loadStockChartTheme(),
      intervalSource: intervals.map((i) => ({ text: i.text, label: i.label })),
      rangeSource: ranges.map((r) => ({ text: r.text, label: r.label })),
      dropDownFields: { text: "label", value: "text" },
      intervalText: interval.text,
      rangeText: range.text,
      hourlyCount: hourlyData.length.toLocaleString("en-US"),
      totalBars: totalBarsFor(interval).toLocaleString("en-US"),
      viewBars: countBars(inView, interval).toLocaleString("en-US"),
      windowText: formatDate(win.from) + " to " + formatDate(win.to),
      border: { width: 0 },
      chartArea: { border: { width: 0 } },
      primaryXAxis: {
        valueType: "DateTime",
        majorGridLines: { width: 0 },
        crosshairTooltip: { enable: true },
        edgeLabelPlacement: "Shift"
      },
      primaryYAxis: {
        title: "Price (USD)",
        labelFormat: "${value}",
        opposedPosition: false,
        labelPosition: "Outside",
        tickPosition: "Outside",
        lineStyle: { width: 0 },
        majorTickLines: { height: 0 },
        crosshairTooltip: { enable: true }
      },
      tooltip: { enable: true },
      crosshair: { enable: true, lineType: "Both" },
      zoomSettings: {
        enableSelectionZooming: true,
        enableMouseWheelZooming: true,
        enablePinchZooming: true,
        enablePan: true,
        mode: "X"
      },
      seriesType: [],
      indicatorType: [],
      trendlineType: []
    };
  },
  methods: {
    load(args) {
      loadStockChartTheme(args);
    },
    getChart() {
      const ref = this.$refs.stockChart;
      return ref.ej2Instances ? (Array.isArray(ref.ej2Instances) ? ref.ej2Instances[0] : ref.ej2Instances) : ref;
    },
    apply() {
      const inView = visibleData(this.selectedRange);
      const win = getWindow(this.selectedRange);
      const chart = this.getChart();
      chart.series[0].dataSource = inView;
      chart.series[0].dataGrouping = groupingSettings(this.selectedInterval);
      chart.refresh();
      this.intervalText = this.selectedInterval.text;
      this.rangeText = this.selectedRange.text;
      this.totalBars = totalBarsFor(this.selectedInterval).toLocaleString("en-US");
      this.viewBars = countBars(inView, this.selectedInterval).toLocaleString("en-US");
      this.windowText = formatDate(win.from) + " to " + formatDate(win.to);
    },
    onIntervalChange(args) {
      this.selectedInterval = intervals.filter((i) => i.text === args.value)[0];
      this.apply();
    },
    onRangeChange(args) {
      this.selectedRange = ranges.filter((r) => r.text === args.value)[0];
      this.apply();
    }
  }
};
</script>
