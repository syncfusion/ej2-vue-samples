<template>
  <div>
    <div class="col-md-8 control-section">
      <div id="wgl-shell" class="wgl-shell" :class="{ 'wgl-busy': busy }">
        <dl class="wgl-kpis">
          <div class="wgl-kpi wgl-kpi-accent">
            <dt>Render time</dt>
            <dd id="wgl-time">{{ renderTimeText }}</dd>
            <p id="wgl-renderer" class="wgl-note" role="status" aria-live="polite">{{ rendererText }}</p>
          </div>
          <div class="wgl-kpi">
            <dt>Points</dt>
            <dd id="wgl-points">{{ pointsText }}</dd>
            <p id="wgl-points-note" class="wgl-note">{{ pointsNoteText }}</p>
          </div>
        </dl>
        <p class="wgl-meta">
          <span id="wgl-progress" class="wgl-progress">{{ progressText }}</span>
        </p>
        <div id="container" ref="container"></div>
      </div>
    </div>
    <div class="col-md-4 property-section">
      <table id="property" title="Properties" style="width: 100%">
        <tr style="height: 50px">
          <td style="width: 50%">
            <div id="wgl-points-label">Points Per Series:</div>
          </td>
          <td style="width: 50%">
            <ejs-dropdownlist id="wgl-points-select" width="100%" :dataSource="pointsList" :fields="listFields" :index="2" :change="pointsChange" aria-labelledby="wgl-points-label"></ejs-dropdownlist>
          </td>
        </tr>
        <tr style="height: 50px">
          <td style="width: 50%">
            <div id="wgl-type-label">Series Type:</div>
          </td>
          <td style="width: 50%">
            <ejs-dropdownlist id="wgl-type-select" width="100%" :dataSource="typeList" :fields="listFields" :index="0" :change="typeChange" aria-labelledby="wgl-type-label"></ejs-dropdownlist>
          </td>
        </tr>
        <tr style="height: 50px">
          <td style="width: 50%">
            <div id="wgl-count-label">Series Count:</div>
          </td>
          <td style="width: 50%">
            <ejs-dropdownlist id="wgl-count-select" width="100%" :dataSource="countList" :fields="listFields" :index="3" :change="countChange" aria-labelledby="wgl-count-label"></ejs-dropdownlist>
          </td>
        </tr>
      </table>
    </div>

    <div id="action-description">
      <p>
        This Vue Chart example uses WebGL boosted rendering to draw up to 25 million points: five drivetrain accelerometer channels of up to 5 million samples each.
      </p>
    </div>
    <div id="description">
      <p>
        Set <code>boostSettings.enable</code> to <code>true</code> and the series above <code>boostThreshold</code> are drawn on the GPU from typed arrays. Use <b>Points per series</b>, <b>Series type</b> and <b>Series count</b> to compare Line, Area and Scatter at different data sizes. The counters show the render time, the total points and the time spent generating the data.
      </p>
      <p style="font-weight: 500"><b>Injecting Module</b></p>
      <p>
        Chart component features are segregated into individual feature-wise modules. To use WebGL rendering, inject the <code>Boost</code> module using the <code>Chart.Inject(Boost)</code> method.
      </p>
      <p>
        More information on rendering large data can be found in this
        <a target="_blank" href="https://ej2.syncfusion.com/vue/documentation/chart/performance-optimization" aria-label="Navigate to the documentation for performance optimization in Vue Chart control">documentation section</a>.
      </p>
    </div>
  </div>
</template>

<script>
import { Chart, LineSeries, AreaSeries, ScatterSeries, Legend, Zoom, Boost } from '@syncfusion/ej2-charts';
import { DropDownListComponent } from '@syncfusion/ej2-vue-dropdowns';
import { Browser, Internationalization } from '@syncfusion/ej2-base';
import { loadChartTheme } from './theme-color';

Chart.Inject(LineSeries, AreaSeries, ScatterSeries, Legend, Zoom, Boost);

const SAMPLE_RATE = 10000;
const CHUNK = 250000;
const CHANNELS = [
  { name: 'Main bearing', offset: 0, shaftHz: 0.25, meshHz: 3.1, burstEvery: 0 },
  { name: 'Gearbox input', offset: 5, shaftHz: 0.25, meshHz: 7.9, burstEvery: 0 },
  { name: 'Gearbox output', offset: 10, shaftHz: 25, meshHz: 412, burstEvery: 37 },
  { name: 'Generator drive end', offset: 15, shaftHz: 25, meshHz: 50, burstEvery: 0 },
  { name: 'Generator fan end', offset: 20, shaftHz: 25, meshHz: 100, burstEvery: 0 }
];

function random(seed) {
  return function () {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };
}

function fillChannel(y, start, end, index, rand) {
  const c = CHANNELS[index];
  const twoPi = Math.PI * 2;
  for (let i = start; i < end; i++) {
    const t = i / SAMPLE_RATE;
    const load = 1 + 0.35 * Math.sin(twoPi * t / 90 + index) + 0.15 * Math.sin(twoPi * t / 23);
    const noise = (rand() + rand() + rand() - 1.5) * 0.5;
    let value = c.offset + load * (0.5 * Math.sin(twoPi * c.shaftHz * t) + 0.35 * Math.sin(twoPi * c.meshHz * t)) + noise;
    if (c.burstEvery) {
      const since = t % c.burstEvery;
      if (since < 0.5) {
        value += 2.4 * Math.exp(-since * 9) * Math.sin(twoPi * 180 * since);
      }
    }
    y[i] = value;
  }
}

export default {
  components: {
    'ejs-dropdownlist': DropDownListComponent
  },
  data: function () {
    return {
      busy: false,
      renderTimeText: '…',
      rendererText: 'Waiting for chart',
      pointsText: '–',
      pointsNoteText: '',
      genText: '–',
      durationText: '',
      progressText: '',
      listFields: { text: 'text', value: 'value' },
      pointsList: [
        { text: '100K', value: 100000 },
        { text: '500K', value: 500000 },
        { text: '1M', value: 1000000 },
        { text: '5M', value: 5000000 }
      ],
      typeList: [
        { text: 'Scatter', value: 'Scatter' },
        { text: 'Line', value: 'Line' },
        { text: 'Area', value: 'Area' }
      ],
      countList: [
        { text: '1', value: 1 },
        { text: '2', value: 2 },
        { text: '3', value: 3 },
        { text: '5', value: 5 }
      ]
    };
  },
  mounted: function () {
    this.unmounted = false;
    this.intl = new Internationalization();
    this.chart = null;
    this.cache = null;
    this.pointsPerSeries = 1000000;
    this.seriesType = 'Scatter';
    this.seriesCount = 5;
    this.job = 0;
    this.timerId = null;
    this.rafId = null;
    this.renderStart = 0;
    this.boosted = {};
    this.hasWebGL = (function () {
      try {
        const canvas = document.createElement('canvas');
        return !!(canvas.getContext('webgl2') || canvas.getContext('webgl'));
      } catch (e) {
        return false;
      }
    })();

    this.renderChart();
  },
  beforeUnmount: function () {
    this.unmounted = true;
    this.job++;
    if (this.timerId !== null) {
      window.clearTimeout(this.timerId);
      this.timerId = null;
    }
    if (this.rafId !== null) {
      window.cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    if (this.chart && !this.chart.isDestroyed) {
      this.chart.destroy();
      this.chart = null;
    }
    this.cache = null;
  },
  methods: {
    formatCount: function (n) {
      return this.intl.formatNumber(n, { format: 'n0' });
    },
    ensureSignals: function (points, channels, run) {
      if (!this.cache || this.cache.points !== points) {
        this.cache = null;
        const x = new Float64Array(points);
        for (let i = 0; i < points; i++) { x[i] = i / SAMPLE_RATE; }
        this.cache = { points: points, x: x, y: [], generatedMs: 0 };
      }
      const set = this.cache;
      const self = this;
      return new Promise(function (resolve) {
        const started = performance.now();
        let channel = set.y.length;
        let offset = 0;
        let y = channel < channels ? new Float64Array(points) : null;
        let rand = random(1000 + channel);
        const step = function () {
          if (run !== self.job || self.unmounted || !self.$refs.container) { return; }
          if (channel >= channels) {
            set.generatedMs += performance.now() - started;
            resolve(set);
            return;
          }
          const end = Math.min(points, offset + CHUNK);
          fillChannel(y, offset, end, channel, rand);
          offset = end;
          const done = (channel * points + offset) / (channels * points);
          self.progressText = 'Generating ' + self.formatCount(points * channels) + ' samples… ' + Math.round(done * 100) + '%';
          if (offset >= points) {
            set.y.push(y);
            channel++;
            offset = 0;
            y = channel < channels ? new Float64Array(points) : null;
            rand = random(1000 + channel);
          }
          self.timerId = window.setTimeout(step, 0);
        };
        step();
      });
    },
    updateKpis: function (set) {
      this.pointsText = this.formatCount(this.pointsPerSeries * this.seriesCount);
      this.pointsNoteText = this.seriesCount + ' × ' + this.formatCount(this.pointsPerSeries) + ' per series';
      this.genText = this.intl.formatNumber(set.generatedMs, { format: 'n0' }) + ' ms';
      this.durationText = this.intl.formatNumber(this.pointsPerSeries / SAMPLE_RATE, { format: 'n0' }) + ' s of data at 10 kHz';
    },
    renderChart: function () {
      const run = ++this.job;
      if (this.cache && this.cache.points !== this.pointsPerSeries && this.chart && !this.chart.isDestroyed) {
        this.chart.destroy();
        this.chart = null;
      }
      this.busy = true;
      this.renderTimeText = '…';
      this.rendererText = this.hasWebGL ? 'Waiting for chart' : 'WebGL is not available in this browser';
      const self = this;

      this.ensureSignals(this.pointsPerSeries, this.seriesCount, run).then(function (set) {
        if (run !== self.job || self.unmounted || !self.$refs.container) { return; }
        self.updateKpis(set);
        self.progressText = 'Rendering…';
        if (self.chart && !self.chart.isDestroyed) { self.chart.destroy(); }
        self.boosted = {};

        const container = self.$refs.container;
        const compact = Browser.isDevice || (container && container.offsetWidth < 600);

        self.chart = new Chart({
          title: 'Drivetrain Vibration Analysis',
          subTitle: 'Acceleration per sensor, offset by 5 g for readability',
          titleStyle: { fontWeight: '600', size: compact ? '14px' : '16px' },
          subTitleStyle: { size: compact ? '11px' : '12px' },
          primaryXAxis: {
            valueType: 'Double',
            title: 'Time (s)',
            labelFormat: '{value}s',
            edgeLabelPlacement: 'Shift',
            minimum: 0,
            maximum: self.pointsPerSeries / SAMPLE_RATE,
            majorGridLines: { width: 0 }
          },
          primaryYAxis: {
            title: 'Acceleration (g)',
            labelFormat: '{value}',
            minimum: -5,
            maximum: self.seriesCount * 5,
            interval: 5,
            lineStyle: { width: 0 },
            majorTickLines: { width: 0 },
            majorGridLines: { dashArray: '3,3' }
          },
          chartArea: { border: { width: 0 } },
          boostSettings: { enable: true, useGPUTranslation: true, seriesThreshold: 50, chunkSize: 3000 },
          series: set.y.slice(0, self.seriesCount).map(function (y, i) {
            return {
              type: self.seriesType,
              name: CHANNELS[i].name,
              width: 1,
              opacity: self.seriesType === 'Area' ? 0.55 : 1,
              marker: { width: 2, height: 2 },
              animation: { enable: false },
              boostThreshold: 5000,
              dataSource: { x: set.x, y: y },
              xName: 'x',
              yName: 'y'
            };
          }),
          legendSettings: { visible: false, position: 'Top' },
          zoomSettings: { enableSelectionZooming: true, enableMouseWheelZooming: true, enablePan: true, mode: 'X' },
          height: compact ? '420px' : '480px',
          load: function (args) {
            loadChartTheme(args);
            self.renderStart = performance.now();
          },
          loaded: function () {
            self.rafId = window.requestAnimationFrame(function () {
              if (run !== self.job || self.unmounted) { return; }
              if (self.renderStart) {
                self.renderTimeText = self.intl.formatNumber(performance.now() - self.renderStart, { format: 'n1' }) + ' ms';
                self.renderStart = 0;
              }
              if (!Object.keys(self.boosted).length) {
                self.rendererText = self.hasWebGL ? 'No boost state reported' : 'WebGL is not available in this browser';
              }
              self.progressText = '';
              self.busy = false;
            });
          },
          boostStateChanged: function (args) {
            self.boosted[args.series.name] = args.isBoosted;
            const names = Object.keys(self.boosted);
            const onGpu = names.filter(function (n) { return self.boosted[n]; }).length;
            self.rendererText = onGpu === names.length
              ? 'WebGL: ' + onGpu + ' of ' + self.seriesCount + ' series on the GPU'
              : onGpu + ' of ' + self.seriesCount + ' series on the GPU (' + args.reason + ')';
          },
          boostFallback: function (args) {
            self.rendererText = 'Fallback: ' + args.message;
          }
        });
        self.chart.appendTo(container);
      });
    },
    pointsChange: function (args) {
      this.pointsPerSeries = +args.value;
      this.renderChart();
    },
    typeChange: function (args) {
      this.seriesType = args.value;
      this.renderChart();
    },
    countChange: function (args) {
      this.seriesCount = +args.value;
      this.renderChart();
    }
  }
};
</script>

<style>
.wgl-shell {
  width: 100%;
  padding: 4px 8px 0;
  box-sizing: border-box;
}

.wgl-kpis {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
  width: 100%;
  margin: 0 0 12px;
  box-sizing: border-box;
}

.wgl-kpi {
  margin: 0;
  padding: 12px 14px;
  border-radius: 10px;
  border: 1px solid rgba(128, 128, 128, .22);
  background: rgba(128, 128, 128, .06);
  min-width: 0;
}

.wgl-kpi-accent {
  background: rgba(99, 102, 241, .10);
  border-color: rgba(99, 102, 241, .35);
}

.wgl-kpi dt {
  font-size: 11px;
  letter-spacing: .06em;
  text-transform: uppercase;
  opacity: .7;
}

.wgl-kpi dd {
  margin: 4px 0 0;
  font-size: 26px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.wgl-note {
  margin: 2px 0 0;
  font-size: 12px;
  opacity: .75;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.wgl-meta {
  margin: 12px 0 0;
  font-size: 13px;
  line-height: 1.5;
}

.wgl-tag {
  display: inline-block;
  padding: 1px 8px;
  margin-right: 6px;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 600;
  border: 1px solid rgba(217, 119, 6, .5);
  color: inherit;
}

.wgl-progress {
  display: block;
  font-weight: 500;
  min-height: 1.5em;
}

.wgl-busy #container {
  opacity: .55;
}

@media (max-width: 640px) {
  .wgl-kpis {
    grid-template-columns: 1fr;
  }

  .wgl-kpi-accent {
    grid-column: auto;
  }

  .wgl-kpi dd {
    font-size: 20px;
  }
}
</style>
