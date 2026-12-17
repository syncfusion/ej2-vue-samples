<template>
    <div class="col-lg-12 control-section">
        <div class="context-window-aiassistview">
            <ejs-aiassistview
                id="aiAssistView"
                ref="aiAssistView"
                :promptSuggestions="suggestions"
                :promptRequest="onPromptRequest"
                :stopRespondingClick="stopResponding"
                conversationStorage="Memory"
                bannerTemplate="bannerTemplate" :showConversationHistory="true">
                <template v-slot:bannerTemplate>
                    <div class="banner-content">
                        <div class="e-icons e-data-bars"></div>
                        <h3>Context Window</h3>
                        <p>Send a few prompts and watch the context window indicator as the conversation grows.</p>
                    </div>
                </template>
            </ejs-aiassistview>
        </div>
    </div>

    <div id="action-description">
        <p>This sample demonstrates the context window of the AI AssistView control. The prompt input shows how much of the model's context window the conversation uses.</p>
    </div>
    <div id="description">
        <p>The context window indicator is enabled by default. As the conversation grows, the prompt input shows how much of the model's context window is in use. The indicator warns as the chat gets long and marks it as almost full near the limit. Models without their own window use the default context window.</p>
        <p>No extra property is set for this sample. The <a target="_blank" href="https://ej2.syncfusion.com/vue/documentation/api/ai-assistview#promptsuggestions">promptSuggestions</a> provide suggested prompts, and the <a target="_blank" href="https://ej2.syncfusion.com/vue/documentation/api/ai-assistview#promptrequest">promptRequest</a> event handles each prompt.</p>
    </div>
</template>

<script>
import { AIAssistViewComponent } from '@syncfusion/ej2-vue-interactive-chat';
import { getOpenAIModelAssistview } from '../common/ai-service';
import { contextWindowSuggestions } from './featureData';

export default {
    components: {
        'ejs-aiassistview': AIAssistViewComponent
    },
    data: function () {
        return {
            suggestions: contextWindowSuggestions,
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
            assistView.promptSuggestions = this.suggestions;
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
    .context-window-aiassistview {
        height: 620px;
        width: 70vw;
        margin: 0 auto;
    }

    .context-window-aiassistview .banner-content .e-data-bars:before {
        font-size: 35px;
    }

    @media only screen and (max-width: 750px) {
        .context-window-aiassistview {
            width: 100%;
        }
    }
</style>
