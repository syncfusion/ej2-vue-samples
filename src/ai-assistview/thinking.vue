<template>
    <div class="col-lg-12 control-section">
        <div class="thinking-aiassistview">
            <ejs-aiassistview
                id="aiAssistView"
                ref="aiAssistViewRef"
                conversationStorage="Memory"
                :prompts="prompts"
                :promptSuggestions="suggestions"
                :showToolCalls="true"
                :showReasoning="true"
                :promptRequest="onPromptRequest"
                :stopRespondingClick="stopResponding"
                bannerTemplate="bannerTemplate"
                :showConversationHistory="true">
                <template v-slot:bannerTemplate>
                    <div class="banner-content">
                        <div class="e-icons e-brain"></div>
                        <h3>Chain of Thoughts</h3>
                        <p>Break down complex problems and think through decisions.</p>
                    </div>
                </template>
            </ejs-aiassistview>
        </div>
    </div>

    <div id="action-description">
        <p>This sample demonstrates the thinking support of the AI AssistView control.</p>
    </div>
    <div id="description">
        <p>In this example, the <a target="_blank" href="https://ej2.syncfusion.com/vue/documentation/api/ai-assistview#bannertemplate">bannerTemplate</a> customizes the banner content. Responses are produced with <code>showToolCalls</code> and <code>showReasoning</code> enabled.</p>
    </div>
</template>

<script>
import { AIAssistViewComponent } from "@syncfusion/ej2-vue-interactive-chat";
import { getOpenAIModelAssistview } from '../common/ai-service';

export default {
    components: {
        'ejs-aiassistview': AIAssistViewComponent
    },

    data: function () {
        return {
            abortController: null,
            suggestions: [
                'Should I refactor this module now or ship the bug fix first?',
                'Walk through how to choose between two implementation options'
            ],
            prompts: [{
                prompt: 'Should I refactor this module now or ship the bug fix first?',
                response: 'Ship the bug fix first. Confirm the corrected behavior, then refactor behind tests so the cleanup does not reopen the issue.'
            }]
        };
    },
    methods: {
        onPromptRequest: async function (args) {
            const assistView = this.$refs.aiAssistViewRef.ej2Instances;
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
    .thinking-aiassistview {
        height: 620px;
        width: 70vw;
        margin: 0 auto;
    }

    .thinking-aiassistview .banner-content .e-brain:before {
        font-size: 35px;
    }

    @media only screen and (max-width: 750px) {
        .thinking-aiassistview {
            width: 100%;
        }
    }
</style>
