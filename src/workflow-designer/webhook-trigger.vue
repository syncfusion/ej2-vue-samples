<template>
<div class="control-pane">
<div class="col-lg-12 control-section">
<div class="wf-layout">
<div class="wf-designer">
<ejs-workflowdesigner
    style="border: 1px solid #e5e7eb;"
    id="workflow"
    ref="workflowDesigner"
    height="640px"
    :notificationRequested="simulatedNotify"
    :created="onCreated" />
</div>
<aside class="wf-panel" aria-label="Webhook request">
<div class="wf-section"><label class="wf-label" for="wf-webhook-payload">Request Payload (JSON)</label>
<ejs-textbox id="wf-webhook-payload" ref="payloadBox" :multiline="true" v-model="webhookPayload"></ejs-textbox></div>
<div class="wf-row wf-row-1"><ejs-button :isPrimary="true" @click="sendWebhook">Send Webhook</ejs-button></div>
</aside>
</div>
</div>
<div id="action-description">
<p>This sample demonstrates the Webhook trigger in the Vue Workflow Designer. An order sent by an online shop is routed by region to the Europe, Americas or operations team.</p>
</div>
<div id="description">
<p>The <strong>Webhook</strong> trigger starts a workflow when an external system, such as a shop, payment provider, or code repository, sends an event. Because a browser cannot receive HTTP requests directly, your backend receives and verifies the request before forwarding it to the page, for example, through SignalR. The page passes a message containing the workflow ID, trigger ID, payload, and authentication status to <code>triggerWebhook</code>. HTTP method and path validation belong to the backend; <code>triggerWebhook</code> does not validate them.</p>
<p>The <strong>Webhook Request</strong> panel simulates the backend. Use <strong>Send Webhook</strong> to start the workflow with the sample payload. Change the <code>region</code> value in <strong>Request Payload (JSON)</strong> to <code>EU</code>, <code>US</code>, or another value, and send the webhook again. The <strong>Route by Region</strong> step notifies the appropriate team based on the region.</p>
</div>
</div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import { WorkflowDesignerComponent } from '@syncfusion/ej2-vue-workflow-designer';
import { ButtonComponent } from '@syncfusion/ej2-vue-buttons';
import { TextBoxComponent } from '@syncfusion/ej2-vue-inputs';
import type { WorkflowNotification, WorkflowNotificationRequestedEventArgs, WorkflowWebhookTriggerMessage } from '@syncfusion/ej2-workflow-designer';
import { getDesigner } from './designer-ref';
import { webhookWorkflow } from './data-source';
import './workflow-sample-layout.css';

export default defineComponent({
    name: 'WebhookTrigger',
    components: {
        'ejs-workflowdesigner': WorkflowDesignerComponent,
        'ejs-button': ButtonComponent,
        'ejs-textbox': TextBoxComponent
    },
    data: function () {
        return {
            webhookPayload: '{\n  "orderId": "ORD-1042",\n  "region": "EU",\n  "total": 129.5\n}'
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
        onCreated: function (): void {
            getDesigner(this.$refs.workflowDesigner).loadWorkflow(webhookWorkflow());
        },
        sendWebhook: function (): void {
            const group: HTMLElement | null = (this.$refs.payloadBox as { ej2Instances: { element: HTMLElement } }).ej2Instances.element.parentElement;
            let body: Object;
            try {
                body = JSON.parse(this.webhookPayload);
            } catch (error) {
                if (group) {
                    group.classList.add('e-error');
                }
                return;
            }
            if (group) {
                group.classList.remove('e-error');
            }
            // The message stands in for what your backend forwards to the page.
            const message: WorkflowWebhookTriggerMessage = {
                workflowId: 'order-webhook', triggerId: 'OrderCreated', payload: body, authenticated: true
            };
            getDesigner(this.$refs.workflowDesigner).triggerWebhook(message).catch(() => undefined);
        }
    }
});
</script>
