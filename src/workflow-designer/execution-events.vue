<template>
<div class="control-pane">
<div class="col-lg-12 control-section">
<div class="wf-layout">
<div class="wf-designer">
<ejs-workflowdesigner
    :notificationRequested="simulatedNotify"
    :customStepRequested="sampleCustomActions"
    :stepPaletteSettings="stepPaletteSettings"
    style="border: 1px solid #e5e7eb;"
    id="workflow"
    ref="workflowDesigner"
    height="640px"
    :created="onCreated" />
</div>
<aside class="wf-panel event-panel" aria-label="Events">
<div class="panel-head"><span class="wf-label">Event Log</span>
<ejs-button @click="clearEvents">Clear Events</ejs-button></div>
<div class="event-groups" role="log" aria-live="polite">
<section v-for="group in groups" :key="group.key" :class="'event-group' + (currentEntry && group.key === currentEntry.groupKey ? ' is-active' : '')">
<h4>{{ group.title }}</h4>
<div v-for="row in group.rows" :key="row.id" :class="'event-row' + (currentEntry && row.id === currentEntry.id ? ' is-current' : '')">
<code>{{ row.name }}</code><span>{{ row.detail }}</span>
</div></section></div>
</aside>
</div>
</div>
<div id="action-description">
<p>This sample demonstrates the events that the Vue Workflow Designer raises while a workflow is edited and run. A stock-value check lists each event under the step that raised it.</p>
</div>
<div id="description">
<p>Execution events report each stage of a workflow run: <code>executionStarted</code>, <code>executionStepStarted</code>, <code>executionStepCompleted</code>, <code>executionStepFailed</code>, and <code>executionCompleted</code>. Edit-time events, such as <code>workflowChanged</code> and <code>selectionChanged</code>, report changes made on the canvas. Use these events for logging, analytics, and custom progress displays.</p>
<p>Select <strong>Execute</strong> to run the workflow. The workflow retrieves catalog data, calculates the stock value through the <code>customStepRequested</code> event, formats the result, and sends a notification through the <code>notificationRequested</code> event. The <strong>Event Log</strong> groups events by step and highlights the latest event. Select, move, or delete a step to view the edit-time events.</p>
</div>
</div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import { WorkflowDesignerComponent } from '@syncfusion/ej2-vue-workflow-designer';
import { ButtonComponent } from '@syncfusion/ej2-vue-buttons';
import type {
    WorkflowApiRequest, WorkflowBeforeItemRemoveEventArgs, WorkflowBeforeRequestSendEventArgs,
    WorkflowBeforeStepExecuteEventArgs, WorkflowChangedEventArgs, WorkflowCustomStepRequestedEventArgs, WorkflowExecutionCompletedEventArgs,
    WorkflowExecutionError, WorkflowExecutionResult, WorkflowExecutionStepCompletedEventArgs, WorkflowExecutionStepFailedEventArgs,
    WorkflowExecutionStepStartedEventArgs, WorkflowNotification, WorkflowNotificationRequestedEventArgs, WorkflowSelectionChangedEventArgs, WorkflowStep
} from '@syncfusion/ej2-workflow-designer';
import { getDesigner } from './designer-ref';
import { CUSTOM_STEP_COLLECTION, EVENT_REFERENCE, eventsWorkflow } from './data-source';
import './workflow-sample-layout.css';

/** The input the purchasing and inventory Custom steps receive. */
interface ProductLine { title: string; price: number; stock: number; }
interface PurchasingInput { sku?: string; quantity?: number; budget?: number; products?: ProductLine[]; }

interface EventEntry { id: number; name: string; detail: string; groupKey: string; groupTitle: string; run: boolean; }

let entryNumber: number = 0;

function truncateText(value: object | string | undefined, limit: number = 90): string {
    let text: string;
    try { text = typeof value === 'string' ? value : JSON.stringify(value); } catch (serializationError) { text = String(value); }
    text = text === undefined ? '' : text;
    return text.length > limit ? text.slice(0, limit) + '…' : text;
}

/** The arguments worth showing for each event (the built-in log already has the full step output). */
function describeEvent(name: string, args: object): string {
    switch (name) {
    case 'executionStarted': return 'run started';
    case 'beforeStepExecute': return 'cancel: ' + !!(args as WorkflowBeforeStepExecuteEventArgs).cancel;
    case 'executionStepStarted': return 'stepType: ' + (args as WorkflowExecutionStepStartedEventArgs).step.stepType;
    case 'executionStepCompleted': return 'result: ' + truncateText((args as WorkflowExecutionStepCompletedEventArgs).response);
    case 'executionStepFailed': {
        const error: WorkflowExecutionError = (args as WorkflowExecutionStepFailedEventArgs).error;
        return (error.code ? error.code + ': ' : '') + error.message;
    }
    case 'beforeRequestSend': {
        const beforeRequestArgs = args as WorkflowBeforeRequestSendEventArgs;
        const request = beforeRequestArgs.request as WorkflowApiRequest;
        return beforeRequestArgs.requestType + ' ' + String(request.method || '') + ' ' + String(request.url || '');
    }
    case 'customStepRequested': {
        const customExecutionArgs = args as WorkflowCustomStepRequestedEventArgs;
        const props = customExecutionArgs.step.props || {};
        return 'actionType: ' + String(props.actionType || '') + ', input: ' + truncateText(props.input as object | string | undefined, 60);
    }
    case 'notificationRequested': {
        const notification: Partial<WorkflowNotification> = (args as WorkflowNotificationRequestedEventArgs).notification || {};
        return (notification.channel || 'Email') + ' to ' + (notification.to || '') + ': ' + (notification.subject || '');
    }
    case 'executionCompleted': {
        const result: WorkflowExecutionResult = (args as WorkflowExecutionCompletedEventArgs).result;
        return 'status: ' + result.status + (result.error ? ' (' + result.error.code + ')' : '');
    }
    case 'workflowChanged': return 'changeType: ' + ((args as WorkflowChangedEventArgs).changeType || 'edit');
    case 'selectionChanged': return 'selected: ' + (((args as WorkflowSelectionChangedEventArgs).selectedItem || {}).id || 'nothing');
    case 'beforeItemRemove': return 'item: ' + ((args as WorkflowBeforeItemRemoveEventArgs).item.id || '');
    default: return '';
    }
}

export default defineComponent({
    name: 'ExecutionEvents',
    components: {
        'ejs-workflowdesigner': WorkflowDesignerComponent,
        'ejs-button': ButtonComponent
    },
    data: function () {
        return {
            purchaseOrder: 40210,
            stepPaletteSettings: { ...CUSTOM_STEP_COLLECTION },
            entries: [] as EventEntry[]
        };
    },
    computed: {
        groups: function () {
            // Groups logged events by the step (or run) that raised them.
            const groups: { key: string; title: string; rows: EventEntry[] }[] = [];
            this.entries.forEach((entry: EventEntry) => {
                let group = groups.filter((existingGroup) => existingGroup.key === entry.groupKey)[0];
                if (!group) { group = { key: entry.groupKey, title: entry.groupTitle, rows: [] }; groups.push(group); }
                group.rows.push(entry);
            });
            return groups;
        },
        currentEntry: function (): EventEntry | undefined {
            return this.entries[this.entries.length - 1];
        }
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
        sampleCustomActions: function (args: WorkflowCustomStepRequestedEventArgs): void {
            // The application's own work behind the Custom steps.
            const props = args.step.props || {};
            const input: PurchasingInput = (props.input || {}) as PurchasingInput;
            const actionType: string = String(props.actionType || '');
            const round = (value: number): number => Math.round(value * 100) / 100;
            switch (actionType) {
            case 'purchasing.createOrder':
                args.complete({ poNumber: 'PO-' + (this.purchaseOrder++), sku: input.sku, quantity: Number(input.quantity), total: round(Number(input.budget)) });
                return;
            case 'inventory.stockValue': {
                const products: ProductLine[] = Array.isArray(input.products) ? input.products : [];
                const lines = products.map((product) => ({ title: product.title, units: product.stock, value: round(product.price * product.stock) }));
                args.complete({ total: round(lines.reduce((sum: number, line: { value: number }) => sum + line.value, 0)), lines: lines });
                return;
            }
            default:
                args.fail(new Error('This sample has no host action named "' + actionType + '".'));
            }
        },
        onCreated: function (): void {
            const designer = getDesigner(this.$refs.workflowDesigner);
            EVENT_REFERENCE.forEach((eventReference) => designer.addEventListener(eventReference.name, (args: object) => this.record(eventReference.name, args)));
            designer.loadWorkflow(eventsWorkflow());
        },
        record: function (name: string, args: object): void {
            // Turns a raised event into a log entry grouped by step.
            const step: WorkflowStep | undefined = (args as { step?: WorkflowStep }).step;
            const key: string = step ? 'step-' + step.id : (/^execution/.test(name) ? 'run' : 'design');
            const title: string = step ? (step.label || step.id) + ' · ' + step.stepType : (key === 'run' ? 'Workflow run' : 'Design time');
            const entry: EventEntry = { id: entryNumber++, name: name, detail: describeEvent(name, args), groupKey: key, groupTitle: title, run: key !== 'design' };
            const kept: EventEntry[] = name === 'executionStarted' ? this.entries.filter((entry: EventEntry) => !entry.run) : this.entries;
            this.entries = kept.concat(entry);
        },
        clearEvents: function (): void {
            this.entries = [];
        }
    }
});
</script>
