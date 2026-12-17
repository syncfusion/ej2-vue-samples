<template>
<div class="control-pane">
<div class="col-lg-12 control-section">

<ejs-workflowdesigner
    style="border: 1px solid #e5e7eb;"
    id="workflow"
    ref="workflowDesigner"
    height="520px"
    :notificationRequested="simulatedNotify"
    :created="onCreated" />
</div>
<div id="action-description">
<p>This sample demonstrates the Scheduled trigger in the Vue Workflow Designer. A stand-up reminder runs every minute, waits on a Delay step and then posts the meeting link.</p>
</div>
<div id="description">
<p>The <strong>Scheduled</strong> trigger starts a workflow at a specific time, at recurring intervals, or based on a cron expression, allowing routine tasks to run automatically. Schedules run only while the page is open. To run them unattended, export the workflow and host it on your server. The <strong>Delay</strong> step pauses execution for a fixed duration, until a specific date, or while a condition remains true.</p>
<p><strong>Run Workflow</strong> to start the schedule. The workflow runs five seconds after the page loads and repeats every minute. Each run posts a reminder, waits five seconds, and then posts the meeting link. Select <strong>Stop</strong> to end the schedule.</p>
</div>
</div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import { WorkflowDesignerComponent } from '@syncfusion/ej2-vue-workflow-designer';
import type { WorkflowNotification, WorkflowNotificationRequestedEventArgs } from '@syncfusion/ej2-workflow-designer';
import { getDesigner } from './designer-ref';
import { scheduleWorkflow } from './data-source';
import './workflow-sample-layout.css';

export default defineComponent({
    name: 'ScheduledTrigger',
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
            getDesigner(this.$refs.workflowDesigner).loadWorkflow(scheduleWorkflow());
        }
    }
});
</script>
