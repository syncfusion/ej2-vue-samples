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
    :created="onCreated" />
</div>
<aside class="wf-panel" aria-label="Layout options">
<div class="wf-section"><span class="wf-label">Top Toolbar</span>
<ejs-checkbox label="Show Toolbar" :checked="true" :change="toggleToolbar"></ejs-checkbox>
<div class="wf-checks">
<ejs-checkbox v-for="item in toolbarItems" :key="item" :label="itemLabel(item)" :checked="true" :change="(changeArgs) => toolbarItem(item, changeArgs)"></ejs-checkbox>
</div></div>
<div class="wf-section"><span class="wf-label">Canvas Toolbar</span>
<div class="wf-checks">
<ejs-checkbox v-for="item in canvasItems" :key="item" :label="itemLabel(item)" :checked="true" :change="(changeArgs) => canvasItem(item, changeArgs)"></ejs-checkbox>
</div></div>
<div class="wf-section"><span class="wf-label">Step Collection</span>
<ejs-checkbox label="Show Step Collection" :checked="true" :change="toggleCollection"></ejs-checkbox></div>
<div class="wf-section"><span class="wf-label">Workflow Actions</span>
<div class="wf-row wf-row-1"><ejs-button @click="addNote">Add Sticky Note</ejs-button><ejs-button @click="removeEnd">Remove End Step</ejs-button></div>
</div>
</aside>
</div>
</div>
<div id="action-description">
<p>This sample demonstrates how to configure the toolbars and panels of the Vue Workflow Designer. You choose which commands and panels appear and drive the canvas from your own buttons.</p>
</div>
<div id="description">
<p>The <strong>Top Toolbar</strong> provides the main workflow commands. Use it to arrange the workflow layout, execute the workflow, lock the canvas, and import or export workflows.</p>
<p>The <strong>Canvas Toolbar</strong> helps you work with the canvas. Use it to add and select elements, add sticky notes, move around the canvas, control the zoom level, fit the workflow to the screen, reset the zoom, or clear the canvas.</p>
<p>The <strong>Step Collection</strong> displays the available workflow steps that can be added to the canvas.</p>
<p>The <strong>Workflow Actions</strong> section provides quick actions to add a sticky note or remove the end step.</p>
</div>
</div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import { WorkflowDesignerComponent } from '@syncfusion/ej2-vue-workflow-designer';
import { ButtonComponent, CheckBoxComponent } from '@syncfusion/ej2-vue-buttons';
import type { WorkflowNotification, WorkflowStep, WorkflowStickyNote, WorkflowNotificationRequestedEventArgs } from '@syncfusion/ej2-workflow-designer';
import { getDesigner } from './designer-ref';
import { toolbarWorkflow, NOTE_COLORS, TOOLBAR_ITEMS, CANVAS_ITEMS } from './data-source';
import './workflow-sample-layout.css';

export default defineComponent({
    name: 'ToolbarAndPanels',
    components: {
        'ejs-workflowdesigner': WorkflowDesignerComponent,
        'ejs-button': ButtonComponent,
        'ejs-checkbox': CheckBoxComponent
    },
    data: function () {
        return {
            noteNumber: 0,
            toolbarItems: TOOLBAR_ITEMS,
            canvasItems: CANVAS_ITEMS,
            toolbarSelected: [...TOOLBAR_ITEMS],
            canvasSelected: [...CANVAS_ITEMS]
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
        itemLabel: function (item: string): string {
            // Toolbar item names as readable labels, for example "ResetZoom" becomes "Reset Zoom".
            return item.replace(/([a-z])([A-Z])/g, '$1 $2');
        },
        toggleItem: function (selectedItems: string[], allItems: string[], item: string, checked: boolean): string[] {
            // Returns the list with the item added (kept in the order of all) or removed.
            return checked ? allItems.filter((candidate: string) => selectedItems.indexOf(candidate) !== -1 || candidate === item) : selectedItems.filter((selectedItem: string) => selectedItem !== item);
        },
        onCreated: function (): void {
            getDesigner(this.$refs.workflowDesigner).loadWorkflow(toolbarWorkflow());
        },
        toggleToolbar: function (changeArgs: { checked: boolean }): void {
            const designer = getDesigner(this.$refs.workflowDesigner);
            designer.toolbarSettings.visible = changeArgs.checked;
            designer.dataBind();
        },
        toolbarItem: function (item: string, changeArgs: { checked: boolean }): void {
            const designer = getDesigner(this.$refs.workflowDesigner);
            this.toolbarSelected = this.toggleItem(this.toolbarSelected, TOOLBAR_ITEMS, item, changeArgs.checked);
            designer.toolbarSettings.items = this.toolbarSelected as typeof designer.toolbarSettings.items;
            designer.dataBind();
        },
        canvasItem: function (item: string, changeArgs: { checked: boolean }): void {
            const designer = getDesigner(this.$refs.workflowDesigner);
            this.canvasSelected = this.toggleItem(this.canvasSelected, CANVAS_ITEMS, item, changeArgs.checked);
            designer.canvasToolbarSettings.items = this.canvasSelected as typeof designer.canvasToolbarSettings.items;
            designer.dataBind();
        },
        toggleCollection: function (changeArgs: { checked: boolean }): void {
            const designer = getDesigner(this.$refs.workflowDesigner);
            designer.stepPaletteSettings.visible = changeArgs.checked;
            designer.dataBind();
        },
        addNote: function (): void {
            const index: number = this.noteNumber++;
            const note: WorkflowStickyNote = {
                id: 'CodeNote' + index, content: '## Added from code\nCreated with `addWorkflowItem`.',
                position: { x: 140 + (index % 3) * 20, y: 140 + (index % 3) * 20 }, size: { width: 360, height: 160 },
                style: { fill: NOTE_COLORS.amber }
            };
            getDesigner(this.$refs.workflowDesigner).addWorkflowItem(note);
        },
        removeEnd: function (): void {
            const designer = getDesigner(this.$refs.workflowDesigner);
            const end: WorkflowStep | undefined = designer.getWorkflow().workflowSteps.find((step: WorkflowStep) => step.stepType === 'End');
            if (end && end.id) {
                designer.removeWorkflowItem(end.id);
            }
        },
    }
});
</script>
