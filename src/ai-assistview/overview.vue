<template>
    <div class="col-lg-12 control-section">
        <div class="overview-aiassistview">
            <ejs-aiassistview 
                id="aiAssistView" 
                ref="aiAssistViewRef"
                :prompts="prompts"
                :promptSuggestions="suggestions"
                :promptRequest="onPromptRequest"
                :stopRespondingClick="stopResponding"
                :responseToolbarSettings="responseToolbarSettings"
                :enableAttachments="true"
                :attachmentSettings="attachmentSettings"
                :speechToTextSettings="speechToTextSettings"
                :uiTemplates="uiTemplates"
                :created="onCreated"
                :agentModeSettings="agentModeSettings"
                :showCitations="true"
                :showPlanProgress="true"
                :showCheckpoints="true"
                :models="models"
                selectedModel="gpt-4o-mini"
                :contextWindowSettings="contextWindowSettings"
                :voiceSettings="voiceSettings"
                :allowCustomConnectors="true"
                :connectors="connectors"
                :skills="skills"
                :conversationHistory="conversationHistory"
                activeConversationId="weather"
                bannerTemplate="bannerTemplate" :showConversationHistory="true">
                <template v-slot:bannerTemplate="{data}">
                    <div class="banner-content">
                        <div class="e-icons e-assistview-icon"></div>
                        <p>Ask anything. Create faster. Work smarter with AI.</p>
                    </div>
                </template>
            </ejs-aiassistview>
        </div>
    </div>

    <div id="action-description">
        <p>This sample demonstrates a combined AI AssistView that answers prompts with streaming and generative responses. Attach files, speak a prompt, switch models and agent modes, and review citations, context usage, history, plans, checkpoints, voice mode, and skills and connectors.</p>
    </div>
    <div id="description">
        <p>In this example, the overview composes several AI AssistView features in one layout:</p>
        <ul>
            <li><code>bannerTemplate</code> shows the empty-state banner.</li>
            <li><code>addPromptResponse</code> adds the streamed answer. <code>stopRespondingClick</code> cancels it.</li>
            <li>A seeded prompt uses thinking, text, and a generated interface. <code>uiTemplates</code> renders the <code>weather-chart</code> type.</li>
            <li><code>enableAttachments</code> and <code>attachmentSettings</code> allow file upload and removal.</li>
            <li><code>speechToTextSettings</code> enables voice input. <code>responseToolbarSettings</code> adds Copy, Like, Dislike, Read Aloud, and Regenerate.</li>
            <li><code>models</code> and <code>selectedModel</code> choose the model for the next prompt.</li>
            <li><code>agentModeSettings</code> switches agent mode from the prompt input.</li>
            <li><code>showCitations</code> renders source chips from the response <code>sources</code>.</li>
            <li><code>contextWindowSettings</code> shows how much of the model window the conversation uses.</li>
            <li><code>conversationHistory</code> and <code>activeConversationId</code> list and open earlier chats.</li>
            <li><code>showPlanProgress</code> shows step progress. <code>showCheckpoints</code> marks a restorable response state.</li>
            <li><code>voiceSettings</code> enables voice-to-voice conversation.</li>
            <li><code>skills</code>, <code>connectors</code>, and <code>allowCustomConnectors</code> support <code>/</code> skills, <code>@</code> connectors, and the Skills & connectors view.</li>
        </ul>
    </div>
</template>

<script>
import { AIAssistViewComponent } from "@syncfusion/ej2-vue-interactive-chat";
import * as data from './promptResponseData.json';
import { Chart, ColumnSeries, SplineSeries, Category, Legend, Tooltip, Selection, Highlight } from '@syncfusion/ej2-charts';
import { Browser } from '@syncfusion/ej2-base';

Chart.Inject(ColumnSeries, SplineSeries, Category, Legend, Tooltip, Selection, Highlight);
/*
 * AI AssistView re-parses the markup a uiTemplate produces, so a component rendered inside the template would lose its DOM.
 * The templates emit a host element (data-ui-type / data-ui-id) and the chart or grid is created on it afterwards.
 */
const uiData = {};
function setUiData(uiId, data) {
    uiData[uiId] = JSON.parse(JSON.stringify(data || {}));
}
const weatherChartTemplate = '<div class="chart-container" data-ui-type="weather-chart" data-ui-id="${part.uiId}"></div>';
function mountWeatherChart(host, args) {
    new Chart({
        primaryXAxis: {
            valueType: 'Category',
            majorGridLines: { width: 0 },
            minorGridLines: { width: 0 },
            majorTickLines: { width: 0 }
        },
        primaryYAxis: {
            minimum: 0, maximum: 100, interval: 20,
            lineStyle: { width: 0 },
            labelFormat: '{value}°F', majorTickLines: { width: 0 }
        },
        chartArea: { border: { width: 0 } },
        axes: [{
                majorGridLines: { width: 0 },
                rowIndex: 0, opposedPosition: true,
                lineStyle: { width: 0 },
                minimum: 24, maximum: 36, interval: 2,
                name: 'yAxis',
                labelFormat: '{value}°C',
                majorTickLines: { width: 0 }
            }],
        series: [
            {
                type: 'Column',
                dataSource: args.columnData,
                width: 2,
                xName: 'x', yName: 'y',
                name: 'Germany', marker: { visible: true, height: 7, width: 7 }
            },
            {
                type: 'Spline',
                dataSource: args.splineData,
                xName: 'x', yName: 'y',
                width: 2, yAxisName: 'yAxis',
                name: 'Japan',
                marker: { visible: true, width: 7, height: 7, isFilled: true }
            }
        ],
        legendSettings: { visible: false },
        tooltip: { enable: true, enableHighlight: true },
        width: Browser.isDevice ? '100%' : '75%',
        title: 'Weather Data'
    }, host);
}
const mounters = {
    'weather-chart': mountWeatherChart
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
        'ejs-aiassistview': AIAssistViewComponent
    },

    data: function () {
        const defaultPrompts = [{
                prompt: 'How does the weather vary throughout the week in Germany and Japan?',
                response: '**Weekly Weather Overview**<p>The chart below shows temperature variations across the week. The column series represents daily temperature highs, while the spline series reflects a smoother trend of average temperatures.</p>',
                sources: [
                    { title: 'Germany weekly climate', url: 'https://example.com/de-climate', domain: 'example.com', snippet: 'Mid-week highs rise sharply across Germany.' },
                    { title: 'Japan weekly climate', url: 'https://example.com/jp-climate', domain: 'example.com', snippet: 'Average temperatures stay steady through the week.' }
                ],
                usage: { inputTokens: 8200, outputTokens: 640 },
                suggestions: data['overviewSuggestions'] || [],
                blocks: data['weatherBlockData']
            }];
        return {
            suggestions: data['overviewSuggestions'] || [],
            prompts: defaultPrompts,
            toolFilter: 'weather-chart',
            uiTemplates: {
                'weather-chart': weatherChartTemplate
            },
            responseToolbarSettings: {
                items: [
                    { iconCss: 'e-icons e-assist-copy', tooltip: 'Copy' },
                    { iconCss: 'e-icons e-assist-like', tooltip: 'Like' },
                    { iconCss: 'e-icons e-assist-dislike', tooltip: 'Need Improvement' },
                    { iconCss: 'e-icons e-assist-audio', tooltip: 'Read Aloud' },
                    { iconCss: 'e-icons e-assist-regenerate', tooltip: 'Regenerate' }
                ]
            },
            attachmentSettings: {
                saveUrl: 'https://services.syncfusion.com/vue/production/api/FileUploader/Save',
                removeUrl: 'https://services.syncfusion.com/vue/production/api/FileUploader/Remove'
            },
            speechToTextSettings: { enable: true },
            agentModeSettings: { enable: true },
            contextWindowSettings: { enable: true },
            voiceSettings: { enable: true },
            models: [
                { id: 'gpt-4o-mini', name: 'gpt-4o-mini' },
                { id: 'gpt-5-mini', name: 'gpt-5-mini' },
                { id: 'gpt-5', name: 'gpt-5' }
            ],
            connectors: [
                {
                    id: 'weather-mcp',
                    name: 'Weather MCP',
                    description: 'Remote MCP server for weekly forecasts.',
                    status: 'connected',
                    enabled: true,
                    transport: 'mcp',
                    serverUrl: 'https://example.com/mcp/weather',
                    tools: [{ id: 'weekly-forecast', description: 'Reads the weekly forecast for a region.' }]
                },
                {
                    id: 'deepwiki',
                    name: 'DeepWiki',
                    description: 'Documentation of public GitHub repositories.',
                    status: 'connected',
                    enabled: true,
                    transport: 'mcp',
                    serverUrl: 'https://mcp.deepwiki.com/mcp',
                    tools: [{ id: 'read-wiki', description: 'Reads documentation for a public repository.' }]
                },
                {
                    id: 'clock',
                    name: 'World clock',
                    description: 'Local time anywhere.',
                    status: 'connected',
                    enabled: true,
                    tools: [{ id: 'get-local-time', description: 'Current date and time in a time zone.' }]
                }
            ],
            skills: [
                {
                    id: 'summarize',
                    name: 'Summarize',
                    description: 'Summarizes the selected weather comparison.',
                    sample: 'Summarize the weekly weather comparison.',
                    instructions: 'Summarize the comparison in a short paragraph and keep the cited sources.'
                },
                {
                    id: 'rewrite',
                    name: 'Rewrite',
                    description: 'Rewrite content for clarity and professionalism.',
                    sample: 'Improve clarity and professional tone',
                    instructions: 'Rewrite the content for clarity and a professional tone.'
                }
            ],
            conversationHistory: [
                { id: 'weather', title: 'Weekly weather', prompts: defaultPrompts },
                {
                    id: 'notes',
                    title: 'Meeting notes',
                    isPinned: true,
                    prompts: [{
                        prompt: 'Summarize the planning meeting.',
                        response: 'The team agreed to compare weekly forecasts and publish the chart.'
                    }]
                }
            ],
            abortController: null
        };
    },

    methods: {
        onCreated() {
            watchUi(this.$refs.aiAssistViewRef.ej2Instances.element);
            this.showTools(this.$refs.aiAssistViewRef.ej2Instances, this.prompts[0].blocks, 'weather');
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
                setUiData(tool.toolName + '-' + id, tool.props || {});
                node.parts.splice(textIndex < 0 ? node.parts.length : textIndex + 1, 0, {
                    type: 'ui',
                    uiId: tool.toolName + '-' + id,
                    status: 'submitted',
                    spec: {
                        type: tool.toolName,
                        title: (tool.props && tool.props.title) || tool.toolName,
                        data: tool.props || {}
                    }
                });
            });
            if (view.threadView && view.threadView.refresh) {
                view.threadView.refresh();
            }
        },

        getRandomResponse(regeneratedResponses) {
            if (Array.isArray(regeneratedResponses)) {
                return regeneratedResponses[Math.floor(Math.random() * regeneratedResponses.length)];
            }
            return regeneratedResponses;
        },

        stopResponding() {
            if (this.abortController) {
                this.abortController.abort();
            }
        },

        onPromptRequest(args) {
            const inst = this.$refs.aiAssistViewRef.ej2Instances;
            this.abortController = new AbortController();
            setTimeout(() => {
                const foundPrompt = (this.prompts || []).find(p => p.prompt === args.prompt);
                const defaultResponse = 'For real-time prompt processing, connect the AI AssistView control to your preferred AI service or provide sample responses in `promptResponseData.json`.';
                const responseHtml = foundPrompt
                    ? (foundPrompt.regeneratedResponses
                        ? this.getRandomResponse(foundPrompt.regeneratedResponses)
                        : foundPrompt.response)
                    : defaultResponse;
                inst.addPromptResponse(responseHtml);
                inst.promptSuggestions = foundPrompt?.suggestions || data['overviewSuggestions'] || [];
            }, 2000);
        }
    }
};
</script>

<style>
    .overview-aiassistview {
        height: 620px;
        width: 70vw;
        margin: 0 auto;
    }

    .overview-aiassistview .banner-content .e-assistview-icon:before {
        font-size: 35px;
    }

    .overview-aiassistview .banner-content i {
        font-size: 16px;
        margin-top: 10px;
    }

    .overview-aiassistview .chart-container {
        width: fit-content;
    }

    .overview-aiassistview .chart-container svg text {
        fill: rgba(0, 0, 0, 1);
    }

    body[class*="highcontrast"] .overview-aiassistview .chart-container svg text,
    body[class*="dark"] .overview-aiassistview .chart-container svg text {
        fill: white;
    }

    @media only screen and (max-width: 750px) {
        .overview-aiassistview {
            width: 100%;
        }
    }

    #aiAssistView .e-response-item-template .e-toolbar-items {
        margin-left: 35px;
    }
</style>