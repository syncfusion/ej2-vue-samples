<template>
    <div class="col-lg-12 control-section">
        <div class="quote-reply-aiassistview">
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
                        <div class="e-icons e-blockquote"></div>
                        <h3>Quote Reply</h3>
                        <p>Select text in an answer, then choose Quote in reply or press Alt+Q.</p>
                    </div>
                </template>
            </ejs-aiassistview>
        </div>
    </div>
    <div id="action-description">
        <p>This sample demonstrates the quote reply feature of the AI AssistView control. Selecting text in an answer quotes that text in the next prompt so the model can respond to a specific part of the conversation.</p>
    </div>
    <div id="description">
        <p>In this example, select text in an assistant answer and choose <b>Quote in reply</b> (keyboard: <code>Alt+Q</code>). The quoted text is shown above the prompt input and is sent with the next prompt. This sample does not call <code>setQuotedText</code>.</p>
        <p><a target="_blank" href="https://ej2.syncfusion.com/vue/documentation/api/ai-assistview#promptrequest">promptRequest</a> handles the prompt, and <code>addPromptResponse</code> adds the answer. <code>stopRespondingClick</code> aborts the request. <a target="_blank" href="https://ej2.syncfusion.com/vue/documentation/api/ai-assistview#promptsuggestions">promptSuggestions</a> offers follow-up prompts, and <a target="_blank" href="https://ej2.syncfusion.com/vue/documentation/api/ai-assistview#bannertemplate">bannerTemplate</a> customizes the banner. <code>conversationStorage</code> set to <code>Memory</code> keeps the conversation for the session.</p>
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
                'Summarize the key points of quote reply',
                'How do I quote part of an answer?'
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
    .quote-reply-aiassistview {
        height: 620px;
        width: 70vw;
        margin: 0 auto;
    }
    .quote-reply-aiassistview .banner-content .e-blockquote:before {
        font-size: 35px;
    }
    @media only screen and (max-width: 750px) {
        .quote-reply-aiassistview {
            width: 100%;
        }
    }
</style>
