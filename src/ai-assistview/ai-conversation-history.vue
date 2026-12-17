<template>
    <div class="col-lg-12 control-section">
        <div class="conversation-history-aiassistview">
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
                        <div class="e-icons e-history"></div>
                        <h3>Conversation History</h3>
                        <p>Start a conversation, then open the history panel to return to an earlier one.</p>
                    </div>
                </template>
            </ejs-aiassistview>
        </div>
    </div>

    <div id="action-description">
        <p>This sample demonstrates the conversation history of the AI AssistView control. Earlier conversations stay available from the history panel.</p>
    </div>
    <div id="description">
        <p>The conversation history panel is shown by default. It lists earlier conversations and offers a new chat and search, so a previous conversation can be opened again. The header shows the title of the open conversation.</p>
        <p>No extra property is set for this sample. The <a target="_blank" href="https://ej2.syncfusion.com/vue/documentation/api/ai-assistview#promptsuggestions">promptSuggestions</a> provide suggested prompts, and the <a target="_blank" href="https://ej2.syncfusion.com/vue/documentation/api/ai-assistview#promptrequest">promptRequest</a> event handles each prompt.</p>
    </div>
</template>

<script>
import { AIAssistViewComponent } from '@syncfusion/ej2-vue-interactive-chat';
import { getOpenAIModelAssistview } from '../common/ai-service';
import { conversationHistorySuggestions } from './featureData';

export default {
    components: {
        'ejs-aiassistview': AIAssistViewComponent
    },
    data: function () {
        return {
            suggestions: conversationHistorySuggestions,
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
    .conversation-history-aiassistview {
        height: 620px;
        width: 70vw;
        margin: 0 auto;
    }

    .conversation-history-aiassistview .banner-content .e-history:before {
        font-size: 35px;
    }

    @media only screen and (max-width: 750px) {
        .conversation-history-aiassistview {
            width: 100%;
        }
    }
</style>
