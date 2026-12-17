<template>
    <div class="col-lg-12 control-section">
        <div class="default-aiassistview">
            <ejs-aiassistview id="aiAssistView" ref="aiassist" conversationStorage="Memory" :promptSuggestions="suggestion" :promptRequest="onPromptRequest" bannerTemplate="bannerTemplate" :showConversationHistory="true">
                <template v-slot:bannerTemplate="{data}">
                    <div class="banner-content">
                        <div class="e-icons e-assistview-icon"></div>
                        <h3>AI Assistance</h3>
                        <p>To get started, provide input or choose a suggestion.</p>
                    </div>
                </template>
            </ejs-aiassistview>
        </div>
    </div>
    <div id="action-description">
        <p>This sample demonstrates the default functionalities of the AI AssistView component. The AI AssistView creates an interface through which users can interact with AI-driven suggestions and prompts.</p>
    </div>
    <div id="description">
        <p>In this example, the  <a target="_blank" href="https://ej2.syncfusion.com/vue/documentation/api/ai-assistview#bannertemplate">bannerTemplate</a> customizes the banner content. The  <a target="_blank" href="https://ej2.syncfusion.com/vue/documentation/api/ai-assistview#promptsuggestions">promptSuggestions</a> provides AI prompt suggestions, and  <a target="_blank" href="https://ej2.syncfusion.com/vue/documentation/api/ai-assistview#promptrequest">promptRequest</a> handles prompt requests when triggered.</p>
    </div>
</template>
<script>
import { AIAssistViewComponent } from "@syncfusion/ej2-vue-interactive-chat";
import * as data from './promptResponseData.json';

export default {
    components: { 
        'ejs-aiassistview': AIAssistViewComponent
    },

    data: function () {
        return {
            items: [{ text: 'Profile' }, { text: 'Settings' }, { separator: true }, { text: 'Log out' }],
            suggestion: data['defaultSuggestions'],
            prompts: data['defaultPromptResponseData']
        };
    },
    methods: {
        onPromptRequest: function (args) {
            let defaultAiassist = this.$refs.aiassist.ej2Instances;
            setTimeout(() => {
                var foundPrompt = this.prompts.find((promptObj) => promptObj.prompt === args.prompt);

                if (foundPrompt) {
                    defaultAiassist.addPromptResponse(foundPrompt.response);
                    defaultAiassist.promptSuggestions = foundPrompt.suggestionData;
                }
                else {
                    defaultAiassist.addPromptResponse("<p>For real-time prompt processing, connect the AIAssistView component to your preferred AI service, such as OpenAI or Azure Cognitive Services. Ensure you obtain the necessary API credentials to authenticate and enable seamless integration.</p>"); 
                    defaultAiassist.promptSuggestions = this.suggestion;
                }
            }, 2000);
        }
    }
};
</script>

<style>
    .default-aiassistview {
        height: 620px;
        width: 70vw;
        margin: 0 auto;
    }

    .default-aiassistview .banner-content .e-assistview-icon:before {
        font-size: 35px;
    }

    @media only screen and (max-width: 750px) {
        .default-aiassistview {
            width: 100%;
        }
    }

</style>