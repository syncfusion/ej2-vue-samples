<template>
<div class="control-pane">
<div class="col-lg-12 control-section">

<ejs-workflowdesigner
    style="border: 1px solid #e5e7eb;"
    id="workflow"
    ref="workflowDesigner"
    height="640px"
    :notificationRequested="simulatedNotify"
    :created="onCreated" />
</div>
<div id="action-description">
<p>This sample demonstrates the Form Input trigger in the Vue Workflow Designer. A conference registration form starts the workflow, and a Switch step sends each registrant the matching confirmation email.</p>
</div>
<div id="description">
<p>The <strong>Form Input</strong> trigger opens a form when the workflow runs and starts the workflow using the submitted values. Use it to collect information before work begins, such as registrations, requests, or orders. The form supports nine field types: <strong>TextBox</strong>, <strong>TextArea</strong>, <strong>Number</strong>, <strong>Date</strong>, <strong>Password</strong>, <strong>Email</strong>, <strong>DropDown</strong>, <strong>CheckBoxes</strong>, and <strong>RadioButton</strong>. Required fields must be completed before submission, and the <code>formTitle</code> property sets the form heading.</p>
<p>Run the workflow, complete the <strong>Annual Conference Registration</strong> form, and submit it. Later steps can access the submitted values using expressions such as <code v-pre>{{$.nodes["Register"].response}}</code>, where <code>Register</code> is the ID of the Registration Form step. For example, <code v-pre>{{$.nodes["Register"].response.email}}</code> returns the email address entered in the form.</p>
<p>The <strong>Route by Ticket</strong> step checks the selected ticket type and sends workshop attendees a confirmation with workshop details, while all other attendees receive the standard confirmation.</p>
<p>Open the <strong>Execution Log</strong> to view the submitted values and the path taken by the workflow.</p>
</div>
</div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import { WorkflowDesignerComponent } from '@syncfusion/ej2-vue-workflow-designer';
import type { WorkflowNotification, WorkflowNotificationRequestedEventArgs } from '@syncfusion/ej2-workflow-designer';
import { getDesigner } from './designer-ref';
import { formsWorkflow } from './data-source';
import './workflow-sample-layout.css';

export default defineComponent({
    name: 'FormInputTrigger',
    components: {
        'ejs-workflowdesigner': WorkflowDesignerComponent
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
            getDesigner(this.$refs.workflowDesigner).loadWorkflow(formsWorkflow());
        }
    }
});
</script>
