<template>
    <div class="col-lg-12 control-section">
        <div class="model-picker-aiassistview">
            <ejs-aiassistview
                id="aiAssistView"
                ref="aiAssistView"
                :promptSuggestions="suggestions"
                :models="models"
                :selectedModel="selectedModel"
                :promptRequest="onPromptRequest"
                :stopRespondingClick="stopResponding"
                conversationStorage="Memory"
                bannerTemplate="bannerTemplate" :showConversationHistory="true">
                <template v-slot:bannerTemplate>
                    <div class="banner-content">
                        <div class="e-icons e-ai-chat"></div>
                        <h3>Model Picker</h3>
                        <p>Choose an AI model from the picker before sending your prompt to compare responses across models.</p>
                    </div>
                </template>
            </ejs-aiassistview>
        </div>
    </div>

    <div id="action-description">
        <p>This sample demonstrates the model picker of the AI AssistView control. Choose a model from the prompt input; that model answers the next prompt.</p>
    </div>
    <div id="description">
        <p>In this example, the <a target="_blank" href="https://ej2.syncfusion.com/vue/documentation/api/ai-assistview#models">models</a> property lists the models offered in the picker of the prompt input. Each entry takes an <code>id</code>, <code>name</code>, optional <code>description</code>, <code>contextWindow</code> and <code>reasoning</code> flag. A reasoning model is marked in the picker. The <a target="_blank" href="https://ej2.syncfusion.com/vue/documentation/api/ai-assistview#selectedmodel">selectedModel</a> property sets the model in use and stays in sync with the picker.</p>
        <p>The <a target="_blank" href="https://ej2.syncfusion.com/vue/documentation/api/ai-assistview#promptrequest">promptRequest</a> event includes the model id in <code>args.model</code>, so the response is generated for the selected model. The picker is disabled while a response is running.</p>
    </div>
</template>

<script>
import { AIAssistViewComponent } from '@syncfusion/ej2-vue-interactive-chat';
import { getOpenAIModelAssistview } from '../common/ai-service';
import { modelPickerModels, modelPickerSuggestions } from './featureData';

export default {
    components: {
        'ejs-aiassistview': AIAssistViewComponent
    },
    data: function () {
        return {
            suggestions: modelPickerSuggestions,
            models: modelPickerModels,
            selectedModel: 'gpt-4o-mini',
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
    .model-picker-aiassistview {
        height: 620px;
        width: 70vw;
        margin: 0 auto;
    }

    .model-picker-aiassistview .banner-content .e-ai-chat:before {
        font-size: 35px;
    }

    @media only screen and (max-width: 750px) {
        .model-picker-aiassistview {
            width: 100%;
        }
    }
</style>
