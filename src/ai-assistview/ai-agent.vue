<template>
    <div class="col-lg-12 control-section">
        <div class="agent-plans-aiassistview">
            <ejs-aiassistview
                id="aiAssistView"
                ref="aiAssistView"
                conversationStorage="Memory"
                :showPlanProgress="true"
                :promptSuggestions="suggestions"
                :promptRequest="onPromptRequest"
                :planChanged="onPlanChanged"
                :stopRespondingClick="stopResponding"
                bannerTemplate="bannerTemplate" :showConversationHistory="true">
                <template v-slot:bannerTemplate>
                    <div class="banner-content">
                        <div class="e-icons e-list-unordered"></div>
                        <h3>Agent Plans</h3>
                        <p>Quote an answer, then approve, edit, or reject the plan before the agent works through it.</p>
                    </div>
                </template>
            </ejs-aiassistview>
        </div>
    </div>
    <div id="action-description">
        <p>This sample demonstrates agent plans with quote reply in the AI AssistView control. A quoted answer becomes a plan the user can approve, edit, or reject before the assistant works through each step.</p>
    </div>
    <div id="description">
        <p>In this example, send a suggestion, or quote answer text and send a prompt. <code>proposePlan</code> waits for approval. <code>planChanged</code> handles <code>planDecision</code>: approval runs <code>updatePlanItem</code> through each step, and rejection posts the feedback. <code>showPlanProgress</code> keeps the current plan above the prompt input. If no plan is proposed, the answer comes from the AI service.</p>
        <p><a target="_blank" href="https://ej2.syncfusion.com/vue/documentation/api/ai-assistview#promptrequest">promptRequest</a> reads <code>args.quote</code> when a quote is present. <code>stopRespondingClick</code> aborts the request and the plan timer. <a target="_blank" href="https://ej2.syncfusion.com/vue/documentation/api/ai-assistview#bannertemplate">bannerTemplate</a> customizes the banner, and <a target="_blank" href="https://ej2.syncfusion.com/vue/documentation/api/ai-assistview#promptsuggestions">promptSuggestions</a> offers follow-up prompts. <code>conversationStorage</code> set to <code>Memory</code> keeps the conversation for the session.</p>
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
                'Plan a reply to the quoted answer',
                'Turn this quote into an action plan'
            ],
            abortController: null,
            planTimer: null
        };
    },
    methods: {
        clearPlanTimer: function () {
            if (this.planTimer) {
                clearTimeout(this.planTimer);
                this.planTimer = null;
            }
        },
        onPlanChanged: function (args) {
            if (!args || args.eventName !== 'planDecision' || !args.payload) {
                return;
            }
            const assistView = this.$refs.aiAssistView.ej2Instances;
            if (args.payload.approved) {
                this.workThroughPlan(args.payload.planId, args.payload.items);
            } else {
                assistView.addPromptResponse('Plan rejected' + (args.payload.feedback ? ': ' + args.payload.feedback : '.'));
            }
        },
        onPromptRequest: async function (args) {
            const assistView = this.$refs.aiAssistView.ej2Instances;
            this.abortController = new AbortController();
            this.clearPlanTimer();
            const quote = args.quote ? String(args.quote).trim() : '';
            const planId = await assistView.proposePlan({
                title: quote ? 'Plan for the quoted reply' : 'Agent plan',
                items: [
                    'Read the quoted answer',
                    'Draft a focused reply',
                    'Check the reply against the quote'
                ]
            });
            if (!planId) {
                const result = await getOpenAIModelAssistview(args, this.abortController);
                if (result && result.response) {
                    assistView.addPromptResponse(result.response, true);
                }
            }
            assistView.promptSuggestions = this.suggestions;
        },
        workThroughPlan: function (planId, items) {
            const assistView = this.$refs.aiAssistView.ej2Instances;
            this.clearPlanTimer();
            const steps = (items || []).map(function (item, index) {
                return typeof item === 'string' ? { id: 'step-' + (index + 1), text: item } : item;
            });
            let index = 0;
            const advance = () => {
                if (this.abortController && this.abortController.signal.aborted) {
                    return;
                }
                if (index > 0) {
                    assistView.updatePlanItem(planId, steps[index - 1].id, 'complete');
                }
                if (index >= steps.length) {
                    assistView.addPromptResponse('The approved plan is complete.\n' + steps.map(function (step) { return step.text; }).join('\n'));
                    return;
                }
                assistView.updatePlanItem(planId, steps[index].id, 'in_progress');
                index += 1;
                this.planTimer = setTimeout(advance, 700);
            };
            advance();
        },
        stopResponding: function () {
            this.clearPlanTimer();
            if (this.abortController) {
                this.abortController.abort();
            }
        }
    }
};
</script>
<style>
    .agent-plans-aiassistview {
        height: 620px;
        width: 70vw;
        margin: 0 auto;
    }
    .agent-plans-aiassistview .banner-content .e-list-unordered:before {
        font-size: 35px;
    }
    @media only screen and (max-width: 750px) {
        .agent-plans-aiassistview {
            width: 100%;
        }
    }
</style>
