<template>
  <div class="col-lg-12 control-section">
    <div class="generative-aiassistview">
      <ejs-aiassistview
        id="aiAssistView"
        ref="aiAssistViewRef"
        :prompts="prompts"
        :promptSuggestions="suggestions"
        conversationStorage="Memory"
        :toolbarSettings="toolbarSettings"
        :showClearButton="true"
        :uiTemplates="uiTemplates"
        :created="onCreated"
        bannerTemplate="bannerTemplate" :showConversationHistory="true">
        <template v-slot:bannerTemplate>
          <div class="banner-content">
            <div class="e-icons e-assistview-icon"></div>
            <h3>AI Assistance Generative UI</h3>
            <p>Ask anything about weather, economy, or market trends.</p>
          </div>
        </template>
      </ejs-aiassistview>
    </div>
  </div>
</template>

<script>
import { AIAssistViewComponent } from "@syncfusion/ej2-vue-interactive-chat";
import promptResponseData from "./promptResponseData.json";
import { Chart, LineSeries, ColumnSeries, BarSeries, AreaSeries, SplineSeries, ScatterSeries, StackingColumnSeries, Category, Legend, Tooltip, Selection, Highlight } from '@syncfusion/ej2-charts';
import { Grid, Page } from '@syncfusion/ej2-grids';

Chart.Inject(LineSeries, ColumnSeries, BarSeries, AreaSeries, SplineSeries, ScatterSeries, StackingColumnSeries, Category, Legend, Tooltip, Selection, Highlight);
Grid.Inject(Page);
/*
 * AI AssistView re-parses the markup a uiTemplate produces, so a component rendered inside the template would lose its DOM.
 * The templates emit a host element (data-ui-type / data-ui-id) and the chart or grid is created on it afterwards.
 */
const uiData = {};
function setUiData(uiId, data) {
    uiData[uiId] = JSON.parse(JSON.stringify(data || {}));
}
const chartToolTemplate = '<div class="chartContainer" data-ui-type="chart-tool" data-ui-id="${part.uiId}"></div>';
const gridToolTemplate = '<div class="gridContainer" data-ui-type="grid-tool" data-ui-id="${part.uiId}"></div>';
const weatherCardTemplate = `<div tabindex="0" class="e-card" id="weather_card" role="button">
  <div class="e-card-header">
    <div class="e-card-header-caption">
      <div class="e-card-header-title">\${data.location}</div>
      <div class="e-card-sub-title">\${data.condition}</div>
    </div>
  </div>
  <div class="e-card-header weather_report">
    <div class="e-card-header-image"></div>
    <div class="e-card-header-caption">
      <div class="e-card-header-title">\${data.temperature}</div>
      <div class="e-card-sub-title">Humidity: \${data.humidity}</div>
      <div class="e-card-sub-title">Wind: \${data.windSpeed}</div>
    </div>
  </div>
</div>`;
const weatherCardDefaults = {
    location: 'Unknown Location',
    temperature: '--',
    condition: '--',
    humidity: '--',
    windSpeed: '--'
};
function mountGenerativeChart(host, args) {
    if (args.privateConsumptionData) {
        new Chart({
            primaryXAxis: { title: 'Years', valueType: 'Category', labelIntersectAction: 'Rotate45', majorGridLines: { width: 0 }, minorGridLines: { width: 0 }, majorTickLines: { width: 0 }, minorTickLines: { width: 0 }, lineStyle: { width: 0 } },
            primaryYAxis: { title: 'Growth (in Billion)', minimum: -3, maximum: 3, interval: 1, lineStyle: { width: 0 }, majorTickLines: { width: 0 }, majorGridLines: { width: 1 }, minorGridLines: { width: 1 }, minorTickLines: { width: 0 }, labelFormat: '{value}B' },
            chartArea: { border: { width: 0 } },
            tooltip: { enable: true, enableHighlight: true },
            legendSettings: { enableHighlight: true },
            series: [
                { type: 'StackingColumn', dataSource: args.privateConsumptionData, xName: 'x', yName: 'y', name: 'Private Consumption' },
                { type: 'StackingColumn', dataSource: args.governmentConsumptionData, xName: 'x', yName: 'y', name: 'Government Consumption' },
                { type: 'StackingColumn', dataSource: args.investmentData, xName: 'x', yName: 'y', name: 'Investment' },
                { type: 'StackingColumn', dataSource: args.foreignTradeData, xName: 'x', yName: 'y', name: 'Net Foreign Trade' },
                { type: 'Line', dataSource: args.gdpData, xName: 'x', yName: 'y', name: 'GDP', width: 2, marker: { visible: true, width: 7, height: 7 } }
            ],
            width: '75%',
            title: 'Annual Growth GDP in France'
        }, host);
        return;
    }
    let chartType = args.chartType || args.type || 'Line';
    if (chartType === 'Pie' || chartType === 'Doughnut') {
        chartType = 'Line';
    }
    const xField = args.xField || args.xName;
    const yField = args.yField || args.yName;
    new Chart({
        title: args.title || '',
        primaryXAxis: { valueType: 'Category', title: args.xAxisTitle || xField, labelIntersectAction: 'Rotate45' },
        primaryYAxis: { title: args.yAxisTitle || yField },
        tooltip: { enable: args.enableTooltip !== false },
        legendSettings: { visible: args.enableLegend !== false },
        series: [{
                type: chartType,
                dataSource: args.dataSource || args.data || [],
                xName: xField,
                yName: yField,
                marker: { visible: true }
            }]
    }, host);
}
function mountGrid(host, args) {
    const rows = args.data || args.dataSource || args.gridData || [];
    const columns = args.columns || (rows.length ? Object.keys(rows[0]).map((field) => ({
        field: field,
        headerText: field,
        width: 150
    })) : []);
    new Grid({
        dataSource: rows,
        columns: columns,
        allowPaging: false,
        pageSettings: { pageSize: 8 },
        width: 'fit-content'
    }, host);
}
const mounters = {
    'chart-tool': mountGenerativeChart,
    'grid-tool': mountGrid
};
function mountPending(root) {
    const hosts = root.querySelectorAll('[data-ui-id]:not([data-rendered])');
    for (let i = 0; i < hosts.length; i++) {
        const host = hosts[i];
        const mount = mounters[host.getAttribute('data-ui-type')];
        if (!mount) {
            continue;
        }
        host.setAttribute('data-rendered', 'true');
        mount(host, uiData[host.getAttribute('data-ui-id')] || {});
    }
}
export function watchUi(root) {
    if (!root || root.uiWatcher) {
        return;
    }
    root.uiWatcher = new MutationObserver(() => mountPending(root));
    root.uiWatcher.observe(root, { childList: true, subtree: true });
    mountPending(root);
}

export default {
  components: {
    "ejs-aiassistview": AIAssistViewComponent
  },

  data() {
    return {
      suggestions: promptResponseData.generativeSuggestions,
      prompts: [{
        prompt: "What are France's GDP growth trends?",
        response: '',
        blocks: promptResponseData.chartBlockData
      }],
      toolFilter: '',
      toolbarSettings: {
        items: [
          { iconCss: "e-icons e-refresh", align: "Right", tooltip: "Start new chat" }
        ],
        itemClicked: (args) => {
          this.toolbarItemClicked(args);
        }
      },
      uiTemplates: {
        "weather-card": weatherCardTemplate,
        "chart-tool": chartToolTemplate,
        "grid-tool": gridToolTemplate
      }
    };
  },

  methods: {
    onCreated() {
      watchUi(this.$refs.aiAssistViewRef.ej2Instances.element);
      this.showTools(this.$refs.aiAssistViewRef.ej2Instances, this.prompts[0].blocks);
    },
        showTools(view, blocks, threadId) {
            const tool = (blocks || []).filter((block) => block && block.blockType === 'tool' && (!this.toolFilter || block.toolName === this.toolFilter))[0];
            const state = view && view.runtime && view.runtime.getState && view.runtime.getState();
            const threads = state && state.threads;
            const thread = threads && (threads[threadId] || threads[state.activeThreadId] || threads[Object.keys(threads)[0]]);
            if (!tool || !thread) {
                return;
            }
            Object.keys(thread.messages || {}).forEach((id) => {
                const node = thread.messages[id];
                if (!node || node.role !== 'assistant') {
                    return;
                }
                node.parts = node.parts || [];
                if (node.parts.some((part) => part.type === 'ui')) {
                    return;
                }
                const textIndex = node.parts.findIndex((part) => part.type === 'text');
                const specData = tool.toolName === 'weather-card' ? Object.assign({}, weatherCardDefaults, tool.props || {}) : (tool.props || {});
                setUiData(tool.toolName + '-' + id, specData);
                node.parts.splice(textIndex < 0 ? node.parts.length : textIndex + 1, 0, {
                    type: 'ui',
                    uiId: tool.toolName + '-' + id,
                    status: 'submitted',
                    spec: {
                        type: tool.toolName,
                        title: (tool.props && tool.props.title) || tool.toolName,
                        data: specData
                    }
                });
            });
            if (view.threadView && view.threadView.refresh) {
                view.threadView.refresh();
            }
        },
    toolbarItemClicked(args) {
      if (args.item.iconCss === "e-icons e-refresh") {
        this.$refs.aiAssistViewRef.ej2Instances.prompts = [];
      }
    }
  }
};
</script>

<style>
.generative-aiassistview {
  height: 620px;
  width: 70vw;
  margin: 0 auto;
}

.generative-aiassistview .banner-content .e-assistview-icon:before {
  font-size: 35px;
}

.generative-aiassistview .chartContainer {
  width: max-content;
}

.generative-aiassistview .chartContainer svg text {
  fill: rgba(0, 0, 0, 1);
}

body[class*="highcontrast"] .generative-aiassistview .chartContainer svg text,
body[class*="dark"] .generative-aiassistview .chartContainer svg text {
  fill: white;
}

@media only screen and (max-width: 750px) {
  .generative-aiassistview {
    width: 100%;
  }
}

#aiAssistView .e-response-item-template .e-toolbar-items {
  margin-left: 35px;
}
</style>