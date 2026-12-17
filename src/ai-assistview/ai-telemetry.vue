<template>
    <div class="col-lg-12 control-section">
        <div class="telemetry-aiassistview">
            <ejs-aiassistview id="aiAssistView" ref="aiassist" conversationStorage="Memory" :promptSuggestions="suggestion" :promptRequest="onPromptRequest" :showResponseMetrics="true" bannerTemplate="bannerTemplate" :showConversationHistory="true">
                <template v-slot:bannerTemplate="{data}">
                    <div class="banner-content">
                        <div class="e-icons e-assistview-icon"></div>
                        <h3>AI Telemetry</h3>
                        <p>Send a prompt or pick a suggestion to see telemetry metrics for the turn.</p>
                    </div>
                </template>
            </ejs-aiassistview>
        </div>
    </div>
    <div id="action-description">
        <p>This sample demonstrates the telemetry functionality in the AI AssistView. When enabled, it captures per-turn metrics such as response duration, streaming chunks, model identifier, and token usage, and reports them on every response.</p>
    </div>
    <div id="description">
        <p>In this example, <code>showResponseMetrics</code> is set to <code>true</code>, so each prompt/response turn reports its metrics. Additionally, the <a target="_blank" href="https://ej2.syncfusion.com/vue/documentation/api/ai-assistview#bannertemplate">bannerTemplate</a> customizes the banner content. The <a target="_blank" href="https://ej2.syncfusion.com/vue/documentation/api/ai-assistview#promptsuggestions">promptSuggestions</a> provides AI prompt suggestions, and <a target="_blank" href="https://ej2.syncfusion.com/vue/documentation/api/ai-assistview#promptrequest">promptRequest</a> handles prompt requests when triggered. Hover the duration chip shown in the response toolbar to inspect the metric breakdown for that turn.</p>
    </div>
</template>
<script>
import { AIAssistViewComponent } from "@syncfusion/ej2-vue-interactive-chat";
import * as data from './promptResponseData.json';

export default {
    components: {
        'ejs-aiassistview': AIAssistViewComponent
    },

    data: function () {
        return {
            suggestion: data['telemetrySuggestions'] || data['defaultSuggestions'],
            prompts: data['telemetrySuggestions'] || data['defaultPromptResponseData']
        };
    },
    methods: {
        onPromptRequest: function (args) {
            const telemetryAIAssistView = this.$refs.aiassist.ej2Instances;
            setTimeout(() => {
                const foundPrompt = this.prompts.find((promptObj) => promptObj.prompt === args.prompt);
                const telemetryData = {
                    model: 'mock-model',
                    inputTokens: 20,
                    outputTokens: 50,
                    reasoningTokens: 5,
                    cachedInputTokens: 2
                };
                if (foundPrompt) {
                    telemetryAIAssistView.addPromptResponse(foundPrompt.response, true);
                    telemetryAIAssistView.promptSuggestions = foundPrompt.suggestions || this.suggestion;
                } else {
                    telemetryAIAssistView.addPromptResponse("<p>For real-time prompt processing, connect the AIAssistView component to your preferred AI service, such as OpenAI or Azure Cognitive Services. Ensure you obtain the necessary API credentials to authenticate and enable seamless integration.</p>", true);
                    telemetryAIAssistView.promptSuggestions = this.suggestion;
                }
            }, 2000);
        }
    }
};
</script>

<style>
    .telemetry-aiassistview {
        height: 620px;
        width: 70vw;
        margin: 0 auto;
    }

    .telemetry-aiassistview .banner-content .e-assistview-icon:before {
        font-size: 35px;
    }

    @media only screen and (max-width: 750px) {
        .telemetry-aiassistview {
            width: 100%;
        }
    }

</style>