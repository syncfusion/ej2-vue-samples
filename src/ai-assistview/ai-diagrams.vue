<template>
    <div class="col-lg-12 control-section">
        <div class="diagrams-aiassistview">
            <ejs-aiassistview
                id="aiAssistView"
                ref="aiAssistView"
                conversationStorage="Memory"
                :promptSuggestions="suggestions"
                :promptRequest="onPromptRequest"
                :stopRespondingClick="stopResponding"
                bannerTemplate="bannerTemplate" :showConversationHistory="true">
                <template v-slot:bannerTemplate>
                    <div class="banner-content">
                        <div class="e-icons e-chart-2d-line"></div>
                        <h3>Mermaid Diagrams</h3>
                        <p>A mermaid block in an answer renders as a diagram card.</p>
                    </div>
                </template>
            </ejs-aiassistview>
        </div>
    </div>
    <div id="action-description">
        <p>This sample demonstrates Mermaid diagrams in the AI AssistView control. A mermaid block in an answer renders as a diagram card with Diagram, Code, Copy, and Open in canvas.</p>
    </div>
    <div id="description">
        <p>In this example, pick a suggestion or ask for a process, system, or relationship. <a target="_blank" href="https://ej2.syncfusion.com/vue/documentation/api/ai-assistview#promptrequest">promptRequest</a> sends the prompt to the AI service, and <code>addPromptResponse</code> adds the answer so a mermaid block can render as a diagram card. <code>stopRespondingClick</code> aborts the request.</p>
        <p><a target="_blank" href="https://ej2.syncfusion.com/vue/documentation/api/ai-assistview#promptsuggestions">promptSuggestions</a> offers the OAuth authorization code flow, a CI/CD pipeline, and the states of an online order. <a target="_blank" href="https://ej2.syncfusion.com/vue/documentation/api/ai-assistview#bannertemplate">bannerTemplate</a> customizes the banner, and <code>conversationStorage</code> set to <code>Memory</code> keeps the conversation for the session.</p>
    </div>
</template>
<script>
import { AIAssistViewComponent } from '@syncfusion/ej2-vue-interactive-chat';
import { getOpenAIModelAssistview } from '../common/ai-service';

export default {
    components: { 'ejs-aiassistview': AIAssistViewComponent },
    data: function () {
        return {
            suggestions: [
                'Draw the OAuth authorization code flow as a sequence diagram',
                'Draw a CI/CD pipeline as a flowchart',
                'Draw the states of an online order'
            ],
            abortController: null
        };
    },
    methods: {
        onPromptRequest: async function (args) {
            const assistView = this.$refs.aiAssistView.ej2Instances;
            this.abortController = new AbortController();
            const result = await getOpenAIModelAssistview(args, this.abortController);
            if (!result) {
                return;
            }
            assistView.addPromptResponse(result.response, true);
        },
        stopResponding: function () {
            if (this.abortController) {
                this.abortController.abort();
            }
        }
    }
};
</script>
<style>
    .diagrams-aiassistview {
        height: 620px;
        width: 70vw;
        margin: 0 auto;
    }
    .diagrams-aiassistview .banner-content .e-chart-2d-line:before {
        font-size: 35px;
    }
    @media only screen and (max-width: 750px) {
        .diagrams-aiassistview {
            width: 100%;
        }
    }
</style>
