<template>
<div class="control-pane">
<div class="col-lg-12 control-section">
<div class="wf-layout">
<div class="wf-designer">
<ejs-workflowdesigner
    :notificationRequested="simulatedNotify"
    style="border: 1px solid #e5e7eb;"
    id="workflow"
    ref="workflowDesigner"
    height="600px"
    :created="onCreated"
    :workflowChanged="show" />
</div>
<aside class="wf-panel" aria-label="Validation">
<div class="wf-section"><span class="wf-label">Validation Actions</span>
<div class="wf-row wf-row-1"><ejs-button @click="loadBroken">Load Workflow With Errors</ejs-button><ejs-button @click="loadFixed">Load Corrected Workflow</ejs-button></div></div>
<div class="wf-section"><span class="wf-label">Validation Results</span>
<p :class="'wf-status ' + (view.isValid ? 'is-ok' : 'is-error')" role="status">{{ view.summary }}</p>
<ul class="validation-list">
<li v-for="(item, index) in view.items" :key="index" :class="'validation-item validation-' + item.type.toLowerCase()">
<div class="validation-head"><span class="validation-type">{{ item.type }}</span><span class="validation-step">{{ item.step }}</span></div>
<div>{{ item.message }}</div>
<code>{{ item.code }}</code>
</li></ul></div>
</aside>
</div>
</div>
<div id="action-description">
<p>This sample demonstrates how to validate a workflow in the Vue Workflow Designer. A large-order alert with configuration errors lists each problem next to the step it belongs to.</p>
</div>
<div id="description">
<p><code>validateWorkflow</code> checks a workflow without running it and returns <code>isValid</code> with a list of messages. Each message has a severity (<code>Error</code>, <code>Warning</code>, or <code>Info</code>), a code, a readable message, and the <code>stepId</code> and <code>propertyPath</code> it concerns. It reports problems such as missing settings, incomplete condition rules, invalid expressions, and unreachable steps. <strong>Execute</strong> performs the same validation first and does not start a workflow that contains errors.</p>
<p>The <strong>Validation Results</strong> panel lists the errors and warnings in the loaded workflow. Whenever a workflow property changes, the <code>workflowChanged</code> event calls the <code>validateWorkflow</code> method automatically and displays the validation details in the log. Select the affected step and correct the issue in the Properties panel. Click <strong>Load Corrected Workflow</strong> to compare the workflow with the corrected version, or <strong>Load Workflow With Errors</strong> to start over.</p>
</div>
</div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import { WorkflowDesignerComponent } from '@syncfusion/ej2-vue-workflow-designer';
import { ButtonComponent } from '@syncfusion/ej2-vue-buttons';
import type { WorkflowDefinition, WorkflowNotification, WorkflowNotificationRequestedEventArgs, WorkflowStep, WorkflowValidationMessage, WorkflowValidationResult } from '@syncfusion/ej2-workflow-designer';
import { getDesigner } from './designer-ref';
import { brokenOrderAlert, orderAlert } from './data-source';
import './workflow-sample-layout.css';

interface ValidationView {
    summary: string;
    isValid: boolean;
    items: { type: string; step: string; message: string; code: string }[];
}

export default defineComponent({
    name: 'WorkflowValidation',
    components: {
        'ejs-workflowdesigner': WorkflowDesignerComponent,
        'ejs-button': ButtonComponent
    },
    data: function () {
        return {
            view: { summary: '', isValid: true, items: [] } as ValidationView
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
            getDesigner(this.$refs.workflowDesigner).loadWorkflow(this.cloneWorkflow(brokenOrderAlert())).then(this.show);
        },
        cloneWorkflow: function (definition: WorkflowDefinition): WorkflowDefinition {
            // Positions are authored in the JSON, so no layout helper is applied.
            return JSON.parse(JSON.stringify(definition));
        },
        show: function (): void {
            // Runs validateWorkflow and turns its messages into the list shown in the panel.
            const designer = getDesigner(this.$refs.workflowDesigner);
            const result: WorkflowValidationResult = designer.validateWorkflow();
            const steps: WorkflowStep[] = designer.getWorkflow().workflowSteps;
            const stepNameOf = (stepId?: string): string => { const matchedStep: WorkflowStep | undefined = steps.filter((candidate: WorkflowStep) => candidate.id === stepId)[0]; return matchedStep ? (matchedStep.label || matchedStep.id || '') : ''; };
            const errors: number = result.messages.filter((validationMessage: WorkflowValidationMessage) => validationMessage.severity === 'Error').length;
            const warnings: number = result.messages.filter((validationMessage: WorkflowValidationMessage) => validationMessage.severity === 'Warning').length;
            const summary: string = result.isValid
                ? (warnings ? 'Ready to run, with ' + warnings + ' warning' + (warnings > 1 ? 's' : '') + '.' : 'No problems found. The workflow is ready to run.')
                : errors + ' error' + (errors > 1 ? 's' : '') + (warnings ? ' and ' + warnings + ' warning' + (warnings > 1 ? 's' : '') : '') + ' to fix before the workflow can run.';
            this.view = {
                summary: summary,
                isValid: result.isValid,
                items: result.messages.map((validationMessage: WorkflowValidationMessage) => ({
                    type: validationMessage.severity,
                    step: validationMessage.stepId ? stepNameOf(validationMessage.stepId) : 'Workflow',
                    message: validationMessage.message,
                    code: validationMessage.code + (validationMessage.propertyPath ? ' · ' + validationMessage.propertyPath : '')
                }))
            };
        },
        loadBroken: function (): void {
            getDesigner(this.$refs.workflowDesigner).loadWorkflow(this.cloneWorkflow(brokenOrderAlert())).then(this.show);
        },
        loadFixed: function (): void {
            getDesigner(this.$refs.workflowDesigner).loadWorkflow(this.cloneWorkflow(orderAlert)).then(this.show);
        }
    }
});
</script>
