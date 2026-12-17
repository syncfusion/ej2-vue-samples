<template>
<div class="control-pane">
<div class="col-lg-12 control-section">
<div class="wf-options" role="group" aria-label="Step template">
<div class="wf-field"><label class="wf-label" for="wf-template-style">Template Style</label>
<ejs-dropdownlist id="wf-template-style" :dataSource="templateStyles" :fields="fields" value="Card" width="200px" :change="styleChanged"></ejs-dropdownlist></div>
</div>
<ejs-workflowdesigner
    :notificationRequested="simulatedNotify"
    style="border: 1px solid #e5e7eb;"
    id="workflow"
    ref="workflowDesigner"
    height="680px"
    :created="onCreated"
    :stepTemplate="stepTemplate"
    :getStepDefaults="getStepDefaults"
    :selectionChanged="onSelectionChanged" />
</div>
<div id="action-description">
<p>This sample demonstrates how to customize step content with a step template in the Vue Workflow Designer. An order-fulfilment workflow switches between two template styles at run time.</p>
</div>
<div id="description">
<p><code>stepTemplate</code> renders each workflow step using custom markup, while the designer manages the node, ports, connections, selection, and dragging. The template receives the step details and its execution state, such as Idle, Running, Completed, or Failed, allowing it to display additional information, progress, and results. Call <code>refreshStepTemplate</code> to redraw the steps when the template depends on external data that the designer does not track.</p>
<p>Choose a <strong>Template Style</strong>: <strong>Detail Card</strong> or <strong>Icon Badge</strong>. The step content is redrawn without changing the workflow or its execution state. Select a step to highlight it, and then select <strong>Execute</strong> to see each step change from running to completed.</p>
</div>
</div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import { WorkflowDesignerComponent } from '@syncfusion/ej2-vue-workflow-designer';
import { DropDownListComponent } from '@syncfusion/ej2-vue-dropdowns';
import type { WorkflowNotification, WorkflowNotificationRequestedEventArgs, WorkflowSelectionChangedEventArgs, WorkflowStep, WorkflowStepState, WorkflowStepTemplateArgs } from '@syncfusion/ej2-workflow-designer';
import { getDesigner } from './designer-ref';
import { stepTemplateWorkflow } from './data-source';
import './workflow-sample-layout.css';

type TemplateStyle = 'Card' | 'Badge';

/** The step props the template reads for its detail line. */
interface StepDetailProps {
    fields: { label?: string }[]; method: string; url: string; conditions: object[]; channel: string; to: string;
}

/** What the step template needs to know that the designer does not track itself. */
interface TemplateState { style: TemplateStyle; selectedId: string; }

/** Palette steps match the card size in Detail Card style; Icon Badge keeps the designer's default step style. */
function stepDefaultsFor(style: TemplateStyle): ((step: WorkflowStep) => WorkflowStep) | undefined {
    return style === 'Card' ? (step: WorkflowStep): WorkflowStep => { step.size = { width: 200, height: 100 }; return step; } : undefined;
}

/** Label, colour and icon path the template draws for each step type. */
interface StepKind { label: string; tint: string; icon: string; }

const KINDS: { [type: string]: StepKind } = {
    FormInputTrigger: { label: 'Form trigger', tint: '#6d28d9', icon: 'M5 3h14v18H5V3Zm3 4v2h8V7H8Zm0 4v2h8v-2H8Zm0 4v2h5v-2H8Z' },
    ApiRequest: { label: 'API request', tint: '#1d4ed8', icon: 'M4 5c0-1.66 3.58-3 8-3s8 1.34 8 3-3.58 3-8 3-8-1.34-8-3Zm0 5v4c0 1.66 3.58 3 8 3s8-1.34 8-3v-4c-1.74 1.22-4.67 2-8 2s-6.26-.78-8-2Zm0 9v-3c1.74 1.22 4.67 2 8 2s6.26-.78 8-2v3c0 1.66-3.58 3-8 3s-8-1.34-8-3Z' },
    Condition: { label: 'Condition', tint: '#b45309', icon: 'M7 3a3 3 0 1 1 0 6 3 3 0 0 1 0-6Zm10 12a3 3 0 1 1 0 6 3 3 0 0 1 0-6ZM7 9v2c0 3.31 2.69 6 6 6h1v2h-1c-4.42 0-8-3.58-8-8V9h2Zm10-6a3 3 0 1 1 0 6 3 3 0 0 1 0-6Z' },
    Notify: { label: 'Notification', tint: '#0f766e', icon: 'M3 5h18v14H3V5Zm2 2v.35l7 4.38 7-4.38V7l-7 4.38L5 7Z' },
    End: { label: 'End', tint: '#475569', icon: 'M6 6h12v12H6V6Z' }
};

const STATE_TEXT: { [state: string]: string } = { Completed: 'Completed', Running: 'Running', Failed: 'Failed' };

const CHECK_PATH = 'M9.2 16.4 4.8 12l1.8-1.8 2.6 2.6 8.2-8.2 1.8 1.8-10 10Z';

function detailOf(step: WorkflowStep): string {
    const props = (step.props || {}) as Partial<StepDetailProps>;
    switch (step.stepType) {
        case 'FormInputTrigger': return (props.fields || []).map((field: { label?: string }) => field.label).join(', ');
        case 'ApiRequest': return (props.method || '') + ' ' + (props.url || '').replace(/^https?:\/\//, '');
        case 'Condition': return (props.conditions || []).length + ' rule(s)';
        case 'Notify': return (props.channel || '') + (props.to ? ' · ' + props.to : '');
        default: return '';
    }
}

function svgIcon(path: string): string {
    return '<svg class="tpl-svg" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="' + path + '" fill="currentColor"></path></svg>';
}

function textPart(className: string, text: string): HTMLElement {
    const element: HTMLElement = document.createElement('div');
    element.className = className;
    element.textContent = text; // step names come from user data
    return element;
}


function cardTemplate(step: WorkflowStep, state: WorkflowStepState, kind: StepKind, selected: boolean): HTMLElement {
    const card: HTMLElement = document.createElement('div');
    card.className = 'tpl-card tpl-card--' + state.toLowerCase() + (selected ? ' tpl-card--selected' : '');
    card.style.setProperty('--tpl-tint', kind.tint);
    card.appendChild(textPart('tpl-card-kind', kind.label));
    card.appendChild(textPart('tpl-card-name', step.label || step.id || ''));
    card.appendChild(textPart('tpl-card-detail', detailOf(step)));
    card.appendChild(textPart('tpl-card-state', STATE_TEXT[state] || 'Not run yet'));
    return card;
}

function badgeTemplate(step: WorkflowStep, state: WorkflowStepState, kind: StepKind, selected: boolean): HTMLElement {
    const host: HTMLElement = document.createElement('div');
    host.className = 'tpl-badge tpl-badge--' + state.toLowerCase() + (selected ? ' tpl-badge--selected' : '');
    host.style.setProperty('--tpl-tint', kind.tint);
    host.setAttribute('aria-label', (step.label || step.id || '') + ', ' + kind.label + ', ' + (STATE_TEXT[state] || 'not run'));
    const shape: HTMLElement = document.createElement('div');
    shape.className = 'tpl-badge-shape';
    shape.innerHTML = '<span class="tpl-badge-icon">' + svgIcon(kind.icon) + '</span>' +
        (state === 'Running' ? '<span class="tpl-badge-orbit"><i></i></span>' : '') +
        (state === 'Completed' ? '<span class="tpl-badge-result">' + svgIcon(CHECK_PATH) + '</span>' : '');
    host.appendChild(shape);
    const badgeCopy: HTMLElement = document.createElement('div');
    badgeCopy.className = 'tpl-badge-copy';
    badgeCopy.appendChild(textPart('tpl-badge-kind', kind.label));
    badgeCopy.appendChild(textPart('tpl-badge-name', step.label || step.id || ''));
    host.appendChild(badgeCopy);
    return host;
}

export default defineComponent({
    name: 'StepTemplate',
    components: {
        'ejs-workflowdesigner': WorkflowDesignerComponent,
        'ejs-dropdownlist': DropDownListComponent
    },
    data: function () {
        return {
            templateStyles: [
                { text: 'Detail Card', value: 'Card' },
                { text: 'Icon Badge', value: 'Badge' }
            ],
            fields: { text: 'text', value: 'value' },
            templateState: { style: 'Card', selectedId: '' } as TemplateState,
            getStepDefaults: stepDefaultsFor('Card')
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
            getDesigner(this.$refs.workflowDesigner).loadWorkflow(stepTemplateWorkflow());
        },
        stepTemplate: function (args: WorkflowStepTemplateArgs): HTMLElement {
            // The designer calls this with { step, state } and expects the step markup back.
            // The template state is read on every draw, so a style switch only needs a refresh.
            const step: WorkflowStep = args.step;
            const kind: StepKind = KINDS[step.stepType || ''] || { label: step.stepType || '', tint: '#475569', icon: KINDS.End.icon };
            const runState: WorkflowStepState = args.state || 'Idle';
            const selected: boolean = step.id === this.templateState.selectedId;
            return this.templateState.style === 'Badge' ? badgeTemplate(step, runState, kind, selected) : cardTemplate(step, runState, kind, selected);
        },
        onSelectionChanged: function (args: WorkflowSelectionChangedEventArgs): void {
            // Redraw only the steps that lost and gained the selection.
            const designer = getDesigner(this.$refs.workflowDesigner);
            const previous: string = this.templateState.selectedId;
            this.templateState.selectedId = args.selectedItem && 'stepType' in args.selectedItem ? String(args.selectedItem.id) : '';
            [previous, this.templateState.selectedId].filter((stepId: string, position: number, stepIds: string[]) => stepId && stepIds.indexOf(stepId) === position)
                .forEach((stepId: string) => designer.refreshStepTemplate(stepId));
        },
        styleChanged: function (changeArgs: { value: TemplateStyle | null }): void {
            if (!changeArgs.value) {
                return;
            }
            // Switches the template style on the existing steps, without reloading the workflow.
            const designer = getDesigner(this.$refs.workflowDesigner);
            this.templateState.style = changeArgs.value;
            designer.getStepDefaults = stepDefaultsFor(changeArgs.value) as (step: WorkflowStep) => WorkflowStep;
            designer.dataBind();
            // The badge is compact, so connectors meet it when the node shrinks to fit. Positions, data and connections are untouched.
            const size: { width: number; height: number } = changeArgs.value === 'Badge' ? { width: 120, height: 104 } : { width: 200, height: 100 };
            designer.getWorkflow().workflowSteps.forEach((step: WorkflowStep) => designer.updateWorkflowItem(step.id as string, { size: size }, true));
            designer.refreshStepTemplate();
        }
    }
});
</script>
