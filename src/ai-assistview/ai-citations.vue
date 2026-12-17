<template>
    <div class="col-lg-12 control-section">
        <div class="citations-aiassistview">
            <ejs-aiassistview
                id="aiAssistView"
                ref="aiAssistView"
                :prompts="prompts"
                :promptSuggestions="suggestions"
                :showCitations="true"
                :promptRequest="onPromptRequest"
                :stopRespondingClick="stopResponding"
                bannerTemplate="bannerTemplate" :showConversationHistory="true">
                <template v-slot:bannerTemplate>
                    <div class="banner-content">
                        <div class="e-icons e-bookmark"></div>
                        <h3>Citations</h3>
                        <p>Pick a suggestion to see numbered citation chips in the answer and the sources they refer to.</p>
                    </div>
                </template>
            </ejs-aiassistview>
        </div>
    </div>

    <div id="action-description">
        <p>This sample demonstrates citations in the AI AssistView control. Source references in a response render as citation chips.</p>
    </div>
    <div id="description">
        <p>In this example, <a target="_blank" href="https://ej2.syncfusion.com/vue/documentation/api/ai-assistview#showcitations">showCitations</a> is enabled so <code>[n]</code> references in the response render as citation chips. Each chip opens the matching source.</p>
        <p>The <a target="_blank" href="https://ej2.syncfusion.com/vue/documentation/api/ai-assistview#addpromptresponse">addPromptResponse</a> method takes the sources in its response details. A source has a <code>title</code>, <code>url</code>, <code>domain</code> and optional <code>snippet</code>. The first source is <code>[1]</code>. The <a target="_blank" href="https://ej2.syncfusion.com/vue/documentation/api/ai-assistview#promptrequest">promptRequest</a> event supplies the prompt that is answered.</p>
    </div>
</template>

<script>
import { AIAssistViewComponent } from '@syncfusion/ej2-vue-interactive-chat';
import { getOpenAIModelAssistview } from '../common/ai-service';
import { citationSuggestions } from './featureData';

const CITATION_SYSTEM_PROMPT = 'Answer the question and cite sources with bracketed numbers such as [1] and [2]. Keep the answer short and specific.';
const UNREACHABLE = 'We could not reach the AI service';

export default {
    components: {
        'ejs-aiassistview': AIAssistViewComponent
    },
    data: function () {
        return {
            citedPrompts: citationSuggestions,
            prompts: [citationSuggestions[0]],
            suggestions: citationSuggestions.map((item) => item.prompt),
            abortController: null
        };
    },
    methods: {
        onPromptRequest: async function (args) {
            const assistView = this.$refs.aiAssistView.ej2Instances;
            const cited = this.citedPrompts.find((item) => item.prompt === args.prompt);
            this.abortController = new AbortController();
            const result = await getOpenAIModelAssistview(
                Object.assign({}, args, { systemPrompt: CITATION_SYSTEM_PROMPT }),
                this.abortController
            );
            if (!result) {
                return;
            }
            const reached = result.response && result.response.indexOf(UNREACHABLE) === -1;
            const response = reached ? result.response : (cited && cited.response);
            if (!response) {
                return;
            }
            assistView.addPromptResponse(response, true, cited ? { sources: cited.sources } : null);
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
    .citations-aiassistview {
        height: 620px;
        width: 70vw;
        margin: 0 auto;
    }

    .citations-aiassistview .banner-content .e-bookmark:before {
        font-size: 35px;
    }

    @media only screen and (max-width: 750px) {
        .citations-aiassistview {
            width: 100%;
        }
    }
</style>
