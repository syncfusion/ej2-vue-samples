<template>
<div class="control-pane">
<div class="col-lg-12 control-section">

<ejs-workflowdesigner
    style="border: 1px solid #e5e7eb;"
    id="workflow"
    ref="workflowDesigner"
    height="560px"
    :notificationRequested="simulatedNotify"
    :customStepRequested="onboardingActions"
    :stepPaletteSettings="stepPaletteSettings"
    :created="onCreated" />
</div>
<div id="action-description">
<p>This sample demonstrates how a workflow hands work to the host application in the Vue Workflow Designer. A customer-onboarding workflow creates an account and a workspace through application code and emails the workspace link.</p>
</div>
<div id="description">
<p>A <strong>Custom</strong> step triggers the <code>customStepRequested</code> event. The values configured on the step, with expressions already resolved, are available through <code>args.step.props</code>. The application performs the custom action and calls <code>args.complete(result)</code> when it succeeds or <code>args.fail(error)</code> when it fails. The returned result becomes the step response. A <strong>Notify</strong> step works similarly through the <code>notificationRequested</code> event. Use these events to connect workflows to your application services.</p>
<p>Select <strong>Execute</strong> and submit the onboarding form. The <strong>Create the Account</strong> step runs the <code>accounts.create</code> action and returns an account ID. The <strong>Create the Workspace</strong> step runs <code>workspaces.create</code>, using the account ID to create and return a workspace URL.</p>
</div>
</div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import { WorkflowDesignerComponent } from '@syncfusion/ej2-vue-workflow-designer';
import type { WorkflowCustomStepRequestedEventArgs, WorkflowNotification, WorkflowNotificationRequestedEventArgs } from '@syncfusion/ej2-workflow-designer';
import { getDesigner } from './designer-ref';
import { CUSTOM_STEP_COLLECTION, hostEventWorkflow } from './data-source';
import './workflow-sample-layout.css';

/** The input the onboarding Custom steps receive. */
interface OnboardingInput { company?: string; plan?: string; accountId?: string; }

export default defineComponent({
    name: 'CustomEventHandling',
    components: {
        'ejs-workflowdesigner': WorkflowDesignerComponent
    },
    data: function () {
        return {
            nextAccount: 5101,
            stepPaletteSettings: { ...CUSTOM_STEP_COLLECTION }
        };
    },
    methods: {
        simulatedNotify: function (args: WorkflowNotificationRequestedEventArgs): void {
            // Delivery is simulated: the step completes with what it would have sent.
            const notification: Partial<WorkflowNotification> = args.notification || {};
            args.complete({
                status: 'processed', simulated: true, channel: notification.channel || 'Email',
                recipient: notification.to || notification.target || notification.channelId || '', subject: notification.subject || '',
                message: notification.message || '', completedAtUtc: new Date().toISOString()
            });
        },
        onboardingActions: function (args: WorkflowCustomStepRequestedEventArgs): void {
            const props = args.step.props || {};
            const input: OnboardingInput = (props.input || {}) as OnboardingInput;
            const actionType: string = String(props.actionType || '');
            // A real application would call its own services here.
            window.setTimeout(() => {
                if (actionType === 'accounts.create') {
                    args.complete({ accountId: 'ACC-' + (this.nextAccount++), company: input.company, plan: input.plan });
                } else if (actionType === 'workspaces.create') {
                    args.complete({ url: 'https://app.contoso.example/w/' + String(input.accountId).toLowerCase() });
                } else {
                    args.fail(new Error('No host action named "' + actionType + '".'));
                }
            }, 400);
        },
        onCreated: function (): void {
            getDesigner(this.$refs.workflowDesigner).loadWorkflow(hostEventWorkflow());
        }
    }
});
</script>
