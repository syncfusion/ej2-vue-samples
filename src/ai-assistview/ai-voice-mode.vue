<template>
    <div class="col-lg-12 control-section">
        <div class="voice-mode-aiassistview">
            <ejs-aiassistview
                id="aiAssistView"
                ref="aiAssistView"
                :promptSuggestions="suggestions"
                :voiceSettings="voiceSettings"
                :promptRequest="onPromptRequest"
                :stopRespondingClick="stopResponding"
                conversationStorage="Memory"
                bannerTemplate="bannerTemplate" :showConversationHistory="true">
                <template v-slot:bannerTemplate>
                    <div class="banner-content">
                        <div class="e-icons e-audio"></div>
                        <h3>Voice Mode</h3>
                        <p>Use the voice button to talk, or pick a suggestion. The answer is spoken back and listening continues.</p>
                    </div>
                </template>
            </ejs-aiassistview>
        </div>
    </div>

    <div id="action-description">
        <p>This sample demonstrates voice mode of the AI AssistView control. The prompt input starts a live voice conversation that listens, answers aloud, and listens again.</p>
    </div>
    <div id="description">
        <p>In this example, <a target="_blank" href="https://ej2.syncfusion.com/vue/documentation/api/ai-assistview#voicesettings">voiceSettings</a> <code>enable</code> is set to <code>true</code> so the voice mode button is shown in the prompt input. Voice mode uses the browser's Web Speech API: it listens, speaks the answer, and listens again.</p>
        <p>The <a target="_blank" href="https://ej2.syncfusion.com/vue/documentation/api/ai-assistview#promptrequest">promptRequest</a> event handles what was said, the same way it handles a typed prompt. The <a target="_blank" href="https://ej2.syncfusion.com/vue/documentation/api/ai-assistview#promptsuggestions">promptSuggestions</a> provide suggested prompts.</p>
    </div>
</template>

<script>
import { AIAssistViewComponent } from '@syncfusion/ej2-vue-interactive-chat';
import { getOpenAIModelAssistview } from '../common/ai-service';
import { voiceModeSuggestions } from './featureData';

export default {
    components: {
        'ejs-aiassistview': AIAssistViewComponent
    },
    data: function () {
        return {
            suggestions: voiceModeSuggestions,
            voiceSettings: {
                enable: true
            },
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
    .voice-mode-aiassistview {
        height: 620px;
        width: 70vw;
        margin: 0 auto;
    }

    .voice-mode-aiassistview .banner-content .e-audio:before {
        font-size: 35px;
    }

    @media only screen and (max-width: 750px) {
        .voice-mode-aiassistview {
            width: 100%;
        }
    }
</style>
