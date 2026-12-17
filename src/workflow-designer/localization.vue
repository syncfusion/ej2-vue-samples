<template>
<div class="control-pane">
<div class="col-lg-12 control-section">

<ejs-workflowdesigner
    style="border: 1px solid #e5e7eb;"
    id="workflow"
    ref="workflowDesigner"
    height="620px"
    :notificationRequested="simulatedNotify"
    :created="onCreated"
    locale="fr" />
</div>
<div id="action-description">
<p>This sample demonstrates the localization support of the Vue Workflow Designer. The whole designer interface is shown in French.</p>
</div>
<div id="description">
<p>The Workflow Designer reads captions, tooltips, help text, messages, and accessible names from the <code>workflow-designer</code> locale module. Register the translations using <code>L10n.load</code>, and set the <code>locale</code> property to the required culture name, such as <code>fr</code> for French. Untranslated keys fall back to English.</p>
<p>Select a step, open the step collection, or select <strong>Execute</strong> to view the translated text in the Properties panel, dialogs, and execution log. Step names, form labels, and sticky notes are part of the workflow data and must be translated separately.</p>
</div>
</div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import { WorkflowDesignerComponent } from '@syncfusion/ej2-vue-workflow-designer';
import { L10n } from '@syncfusion/ej2-base';
import { localizationData } from './localization-data';
import { getDesigner } from './designer-ref';
import type { WorkflowNotification, WorkflowNotificationRequestedEventArgs } from '@syncfusion/ej2-workflow-designer';
import { localizationWorkflow } from './data-source';
import './workflow-sample-layout.css';

export default defineComponent({
    name: 'Localization',
    components: {
        'ejs-workflowdesigner': WorkflowDesignerComponent
    },
    beforeCreate: function (): void {
        L10n.load(localizationData);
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
            getDesigner(this.$refs.workflowDesigner).loadWorkflow(localizationWorkflow());
        }
    }
});
</script>
