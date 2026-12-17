<template>
    <div class="col-lg-12 control-section">
        <div class="split-view-aiassistview">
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
                        <div class="e-icons e-split-vertical"></div>
                        <h3>Split View</h3>
                        <p>Open up to 6 conversations at once, arranged in 3 rows and 3 columns.</p>
                    </div>
                </template>
            </ejs-aiassistview>
        </div>
    </div>
    <div id="action-description">
        <p>This sample demonstrates split view in the AI AssistView control. You can open up to 6 conversations at once, arranged in 3 rows and 3 columns.</p>
    </div>
    <div id="description">
        <p>In this example, split view supports a maximum of 6 panes in a 3 by 3 grid. You can drag and drop chats from the conversation history to open them side by side.</p>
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
                'Fix the month bug in utils.ts',
                'Add JSDoc comments to utils.ts'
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
    .split-view-aiassistview {
        height: 620px;
        width: 70vw;
        margin: 0 auto;
    }
    .split-view-aiassistview .banner-content .e-split-vertical:before {
        font-size: 35px;
    }
    @media only screen and (max-width: 750px) {
        .split-view-aiassistview {
            width: 100%;
        }
    }
</style>
