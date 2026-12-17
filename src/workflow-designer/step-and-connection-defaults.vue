<template>
<div class="control-pane">
<div class="col-lg-12 control-section">
<div class="wf-options" role="group" aria-label="Defaults">
<div class="wf-field"><label class="wf-label" for="wf-connection-type">Connection Type</label>
<ejs-dropdownlist id="wf-connection-type" :dataSource="connectionTypes" value="Orthogonal" width="180px" :change="typeChanged"></ejs-dropdownlist></div>
<ejs-checkbox label="Color Steps by Kind" :checked="true" :change="colorChanged"></ejs-checkbox>
</div>
<ejs-workflowdesigner
    :notificationRequested="simulatedNotify"
    style="border: 1px solid #e5e7eb;"
    id="workflow"
    ref="workflowDesigner"
    height="620px"
    :created="onCreated"
    :getStepDefaults="getStepDefaults"
    :getConnectionDefaults="getConnectionDefaults" />
</div>
<div id="action-description">
<p>This sample demonstrates how to give every step and connection a consistent look in the Vue Workflow Designer. The connection type and the step colours are changed in one place.</p>
</div>
<div id="description">
<p><code>getStepDefaults</code> defines the default size and appearance of every step, while <code>getConnectionDefaults</code> defines the line type, arrowheads, and colors of every connection. Each callback receives a copy of the item and returns the updated item with the defaults applied. New steps and connections automatically use these defaults.</p>
<p>Change the <strong>Connection Type</strong> or clear <strong>Color Steps by Kind</strong> to update the canvas. Add a step from the step collection to see the defaults applied automatically. Select <strong>Execute</strong> to view the execution states: running steps appear magenta, completed steps indigo, failed steps amber, and completed connections indigo.</p>
</div>
</div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import { WorkflowDesignerComponent } from '@syncfusion/ej2-vue-workflow-designer';
import { DropDownListComponent } from '@syncfusion/ej2-vue-dropdowns';
import { CheckBoxComponent } from '@syncfusion/ej2-vue-buttons';
import type { WorkflowConnection, WorkflowConnectionType, WorkflowNotification, WorkflowNotificationRequestedEventArgs, WorkflowStep, WorkflowStepAppearance } from '@syncfusion/ej2-workflow-designer';
import { getDesigner } from './designer-ref';
import { stepDefaultsWorkflow } from './data-source';
import './workflow-sample-layout.css';

/** Step defaults: a vibrant palette with dark text on light fills. */
const DEFAULT_KINDS: { match: (t: string | undefined) => boolean; fill: string; stroke: string }[] = [
    { match: (t: string | undefined) => /Trigger$/.test(t || ''), fill: '#e8f0ff', stroke: '#3d5afe' },
    { match: (t: string | undefined) => t === 'ApiRequest', fill: '#e0f7fa', stroke: '#00acc1' },
    { match: (t: string | undefined) => t === 'Condition' || t === 'Switch', fill: '#fff3e0', stroke: '#fb8c00' },
    { match: (t: string | undefined) => t === 'Notify', fill: '#fce4f3', stroke: '#d81b9a' },
    { match: (t: string | undefined) => t === 'End', fill: '#ede7f6', stroke: '#5e35b1' }
];

const NEUTRAL_DEFAULT: WorkflowStepAppearance = { fill: '#f3e8ff', strokeColor: '#7e57c2', strokeWidth: 2, textColor: '#1f1147' };

const CONNECTOR_COLOR: string = '#7e57c2';

function stepDefaultsFor(colorByKind: boolean): (step: WorkflowStep) => WorkflowStep {
    return (step: WorkflowStep): WorkflowStep => {
        step.size = { width: 180, height: 76 };
        const kind = DEFAULT_KINDS.filter((defaultKind) => defaultKind.match(step.stepType))[0];
        step.appearance = colorByKind && kind ? { fill: kind.fill, strokeColor: kind.stroke, strokeWidth: 2, textColor: '#1f1147' } : NEUTRAL_DEFAULT;
        // Run states: running is magenta, completed is indigo, failed is amber.
        step.stateAppearance = {
            running: { fill: '#ffeffb', strokeColor: '#eb25d1', strokeWidth: 2, textColor: '#4a0b40' },
            completed: { fill: '#e8eaff', strokeColor: '#2a2fc7', strokeWidth: 2, textColor: '#10125c' },
            failed: { fill: '#fff1c2', strokeColor: '#b36b00', strokeWidth: 3, textColor: '#3d2400' }
        };
        return step;
    };
}

function connectionDefaultsFor(connectionType: WorkflowConnectionType): (connection: WorkflowConnection) => WorkflowConnection {
    return (connection: WorkflowConnection): WorkflowConnection => {
        const port: string = String(connection.sourcePort || '');
        connection.type = connectionType;
        connection.targetDecorator = 'Arrow';
        connection.style = port === 'false' ? { strokeColor: CONNECTOR_COLOR, strokeWidth: 2, strokeDashArray: '6 4' }
            : { strokeColor: CONNECTOR_COLOR, strokeWidth: 2 };
        // A completed connection turns indigo and thicker while the run moves through it.
        connection.successStyle = { strokeColor: '#2a2fc7', strokeWidth: 4 };
        return connection;
    };
}

export default defineComponent({
    name: 'StepAndConnectionDefaults',
    components: {
        'ejs-workflowdesigner': WorkflowDesignerComponent,
        'ejs-dropdownlist': DropDownListComponent,
        'ejs-checkbox': CheckBoxComponent
    },
    data: function () {
        return {
            connectionTypes: ['Orthogonal', 'Straight', 'Bezier'] as WorkflowConnectionType[],
            connectionType: 'Orthogonal' as WorkflowConnectionType,
            colorByKind: true,
            getStepDefaults: stepDefaultsFor(true),
            getConnectionDefaults: connectionDefaultsFor('Orthogonal')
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
            getDesigner(this.$refs.workflowDesigner).loadWorkflow(stepDefaultsWorkflow());
        },
        reapply: function (): void {
            // Changing a callback re-applies it: values from the previous callback are replaced, values set on items are kept.
            const designer = getDesigner(this.$refs.workflowDesigner);
            designer.getStepDefaults = stepDefaultsFor(this.colorByKind);
            designer.getConnectionDefaults = connectionDefaultsFor(this.connectionType);
            designer.dataBind();
        },
        typeChanged: function (changeArgs: { value: WorkflowConnectionType }): void {
            this.connectionType = changeArgs.value;
            this.reapply();
        },
        colorChanged: function (changeArgs: { checked: boolean }): void {
            this.colorByKind = changeArgs.checked;
            this.reapply();
        }
    }
});
</script>
