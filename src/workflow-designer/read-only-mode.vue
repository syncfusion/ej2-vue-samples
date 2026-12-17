<template>
<div class="control-pane">
<div class="col-lg-12 control-section">

<ejs-workflowdesigner
    style="border: 1px solid #e5e7eb;"
    id="workflow"
    ref="workflowDesigner"
    height="600px"
    :notificationRequested="simulatedNotify"
    :canvasSettings="canvasSettings"
    :created="onCreated" />
</div>
<div id="action-description">
<p>This sample demonstrates the read-only mode of the Vue Workflow Designer. A leave-request approval is shared in a locked view that people can inspect and run but not change.</p>
</div>
<div id="description">
<p>When <code>canvasSettings.readOnly</code> is set to <code>true</code>, steps, connections, and sticky notes cannot be added, moved, or removed. Changes made to step properties are also not applied. You can still export and run the workflow. Use read-only mode to publish approved workflows or share workflows for review. Select <strong>Lock</strong> from the toolbar or press <strong>Ctrl + L</strong> to switch between editable and read-only modes.</p>
</div>
</div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import { WorkflowDesignerComponent } from '@syncfusion/ej2-vue-workflow-designer';
import type { WorkflowNotification, WorkflowNotificationRequestedEventArgs } from '@syncfusion/ej2-workflow-designer';
import { getDesigner } from './designer-ref';
import { readOnlyWorkflow } from './data-source';
import './workflow-sample-layout.css';

export default defineComponent({
    name: 'ReadOnlyMode',
    components: {
        'ejs-workflowdesigner': WorkflowDesignerComponent
    },
    data: function () {
        return {
            canvasSettings: { readOnly: true }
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
            const designer = getDesigner(this.$refs.workflowDesigner);
            designer.loadWorkflow(readOnlyWorkflow());
        }
    }
});
</script>
