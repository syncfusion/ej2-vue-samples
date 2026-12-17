<template>
<div class="control-pane">
<div class="col-lg-12 control-section">

<ejs-workflowdesigner
    style="border: 1px solid #e5e7eb;"
    id="workflow"
    ref="workflowDesigner"
    height="760px"
    :notificationRequested="simulatedNotify"
    :customStepRequested="sampleCustomActions"
    :stepPaletteSettings="stepPaletteSettings"
    :created="onCreated" />
</div>
<div id="action-description">
<p>This sample demonstrates all 18 step types of the Vue Workflow Designer in one restock review. Low-stock products are priced, approved when over budget and ordered, and the buyer is notified.</p>
</div>
<div id="description">
<p>The step collection groups steps into <strong>Triggers</strong>, <strong>Actions</strong>, <strong>Flow</strong>, <strong>Human</strong>, <strong>AI</strong>, <strong>Output</strong>, and <strong>Custom</strong> categories. Triggers start a workflow; actions retrieve and process data; flow steps branch, loop, and wait; human steps request approval or send notifications; the AI step calls a language model; output steps format results and end each path; and custom steps pass work to your application. Select a step and open its <strong>Properties</strong> to view its configuration.</p>
<p>Any of the four triggers can start the review. The <strong>API Request</strong>, <strong>Filter</strong>, and <strong>Sort</strong> steps find the highest-rated low-stock products. A <strong>Loop</strong> formats each product, and <strong>Set Variable</strong> calculates the budget. Budgets over 500 require manager approval. Approved or within-budget requests reach the <strong>Custom</strong> step, which creates the purchase order. The <strong>AI</strong> step then drafts a summary, and <strong>Notify</strong> emails the buyer. If the request is declined, <strong>Notify</strong> informs the requester instead. <strong>Run Workflow</strong> to start the review.</p>
</div>
</div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import { WorkflowDesignerComponent } from '@syncfusion/ej2-vue-workflow-designer';
import type { WorkflowNotification, WorkflowNotificationRequestedEventArgs, WorkflowCustomStepRequestedEventArgs } from '@syncfusion/ej2-workflow-designer';
import { getDesigner } from './designer-ref';
import { CUSTOM_STEP_COLLECTION, stepTypesWorkflow } from './data-source';
import './workflow-sample-layout.css';

/** The input the purchasing and inventory Custom steps receive. */
interface ProductLine { title: string; price: number; stock: number; }
interface PurchasingInput { sku?: string; quantity?: number; budget?: number; products?: ProductLine[]; }

export default defineComponent({
    name: 'StepTypes',
    components: {
        'ejs-workflowdesigner': WorkflowDesignerComponent
    },
    data: function () {
        return {
            purchaseOrder: 40210,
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
            designer.loadWorkflow(stepTypesWorkflow());
        }
    }
});
</script>
