<template>
    <div class="col-lg-12 control-section">
        <div class="agent-modes-aiassistview">
            <ejs-aiassistview
                id="aiAssistView"
                ref="aiAssistView"
                :promptSuggestions="suggestions"
                :agentModeSettings="agentModeSettings"
                :promptRequest="onPromptRequest"
                :stopRespondingClick="stopResponding"
                conversationStorage="Memory"
                bannerTemplate="bannerTemplate" :showConversationHistory="true">
                <template v-slot:bannerTemplate>
                    <div class="banner-content">
                        <div class="e-icons e-people"></div>
                        <h3>Agent Modes</h3>
                        <p>Choose Ask, Plan, Agent, Researcher, or Writer, then send a prompt in that mode.</p>
                    </div>
                </template>
            </ejs-aiassistview>
        </div>
    </div>

    <div id="action-description">
        <p>This sample demonstrates the agent modes of the AI AssistView control. Choose Ask, Plan, Agent, or a custom agent from the prompt input; that mode answers the next prompt.</p>
    </div>
    <div id="description">
        <p>In this example, the <a target="_blank" href="https://ej2.syncfusion.com/vue/documentation/api/ai-assistview#agentmode">agentMode</a> property shows the mode button and fills its menu. <code>enable</code> turns the button on, <code>selectedMode</code> sets the mode in use (<code>Ask</code>, <code>Plan</code>, <code>Agent</code>, or a custom agent name), and <code>customAgents</code> adds agents with an <code>id</code>, <code>name</code>, <code>description</code>, <code>iconCss</code> and <code>instructions</code>.</p>
        <p>The <a target="_blank" href="https://ej2.syncfusion.com/vue/documentation/api/ai-assistview#promptrequest">promptRequest</a> event includes the built-in mode in <code>args.interactionMode</code> (<code>ask</code>, <code>plan</code> or <code>agent</code>) and the custom agent id in <code>args.selectedAgentId</code>, so the response is generated for the selected mode.</p>
    </div>
</template>

<script>
import { AIAssistViewComponent } from '@syncfusion/ej2-vue-interactive-chat';
import { getOpenAIModelAssistview } from '../common/ai-service';
import { agentModeSuggestions, customAgents } from './featureData';

export default {
    components: {
        'ejs-aiassistview': AIAssistViewComponent
    },
    data: function () {
        return {
            suggestions: agentModeSuggestions,
            agentModeSettings: {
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
    .agent-modes-aiassistview {
        height: 620px;
        width: 70vw;
        margin: 0 auto;
    }

    .agent-modes-aiassistview .banner-content .e-people:before {
        font-size: 35px;
    }

    @media only screen and (max-width: 750px) {
        .agent-modes-aiassistview {
            width: 100%;
        }
    }
</style>
