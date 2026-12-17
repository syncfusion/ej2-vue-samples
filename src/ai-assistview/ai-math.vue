<template>
    <div class="col-lg-12 control-section">
        <div class="math-aiassistview">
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
                        <div class="e-icons e-calculation"></div>
                        <h3>Math Equations</h3>
                        <p>LaTeX formulas in answers render with KaTeX.</p>
                    </div>
                </template>
            </ejs-aiassistview>
        </div>
    </div>
    <div id="action-description">
        <p>This sample demonstrates math equations in the AI AssistView control. LaTeX formulas in answers render with KaTeX.</p>
    </div>
    <div id="description">
        <p>In this example, pick a suggestion or ask a math question. <a target="_blank" href="https://ej2.syncfusion.com/vue/documentation/api/ai-assistview#promptrequest">promptRequest</a> sends the prompt to the AI service, and <code>addPromptResponse</code> adds the answer so LaTeX in the response can render with KaTeX. <code>stopRespondingClick</code> aborts the request.</p>
        <p><a target="_blank" href="https://ej2.syncfusion.com/vue/documentation/api/ai-assistview#promptsuggestions">promptSuggestions</a> offers the quadratic formula, compound interest, and the Fourier transform. <a target="_blank" href="https://ej2.syncfusion.com/vue/documentation/api/ai-assistview#bannertemplate">bannerTemplate</a> customizes the banner, and <code>conversationStorage</code> set to <code>Memory</code> keeps the conversation for the session.</p>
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
                'Derive the quadratic formula',
                'Compound interest: 10,000 at 7% a year plus 500 a month for 10 years',
                'Explain the Fourier transform with its formula'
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
    .math-aiassistview {
        height: 620px;
        width: 70vw;
        margin: 0 auto;
    }
    .math-aiassistview .banner-content .e-calculation:before {
        font-size: 35px;
    }
    @media only screen and (max-width: 750px) {
        .math-aiassistview {
            width: 100%;
        }
    }
</style>
