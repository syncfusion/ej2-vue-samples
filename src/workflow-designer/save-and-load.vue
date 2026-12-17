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
    :toolbarSettings="toolbarSettings"
    :workflowChanged="onChanged" />
</div>
<aside class="wf-panel wf-panel-wide" aria-label="Save and load">
<p :class="'wf-status is-' + status.kind" role="status">{{ status.text }}</p>
<div class="wf-section"><span class="wf-label">Workflow Actions</span>
<div class="wf-row"><ejs-button :isPrimary="true" @click="save">Save Workflow</ejs-button><ejs-button @click="revert">Revert to Saved</ejs-button><ejs-button @click="download">Download JSON</ejs-button><ejs-button @click="openFile">Open JSON File</ejs-button></div></div>
<div class="wf-section wf-json"><label class="wf-label" for="wf-workflow-json">Workflow JSON</label>
<ejs-textbox id="wf-workflow-json" :multiline="true" v-model="workflowJson"></ejs-textbox>
<div class="wf-row wf-row-1"><ejs-button @click="loadJson">Apply JSON</ejs-button></div></div>
<input type="file" accept="application/json" style="display: none;" tabindex="-1" aria-hidden="true" ref="fileInput" @change="fileChanged" />
</aside>
</div>
</div>
<div id="action-description">
<p>This sample demonstrates how to save and load workflows as JSON in the Vue Workflow Designer. You can take snapshots, revert changes, edit the JSON directly and move workflows through files.</p>
</div>
<div id="description">
<p><code>saveWorkflow</code> returns the workflow as JSON, including its steps, settings, positions, connections, and sticky notes. The exported JSON can be stored in a database, maintained in source control, or shared with others. AI step keys and credential header values are excluded. <code>loadWorkflow</code> accepts a JSON string, an object, or a file, validates its structure, and replaces the workflow on the canvas.</p>
<p>Edit the workflow and select <strong>Save Workflow</strong> to save a snapshot. Select <strong>Revert to Saved</strong> to restore that snapshot. You can also edit the content under <strong>Workflow JSON</strong> and select <strong>Apply JSON</strong>, or use <strong>Download JSON</strong> and <strong>Open JSON File</strong> to move workflows between sessions. The status message uses the <code>workflowChanged</code> event to indicate unsaved changes.</p>
</div>
</div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import { WorkflowDesignerComponent } from '@syncfusion/ej2-vue-workflow-designer';
import { ButtonComponent } from '@syncfusion/ej2-vue-buttons';
import { TextBoxComponent } from '@syncfusion/ej2-vue-inputs';
import { getDesigner } from './designer-ref';
import type { WorkflowNotification, WorkflowNotificationRequestedEventArgs } from '@syncfusion/ej2-workflow-designer';
import { saveLoadWorkflow } from './data-source';
import './workflow-sample-layout.css';

export default defineComponent({
    name: 'SaveAndLoad',
    components: {
        'ejs-workflowdesigner': WorkflowDesignerComponent,
        'ejs-button': ButtonComponent,
        'ejs-textbox': TextBoxComponent
    },
    data: function () {
        return {
            toolbarSettings: { items: ['Undo', 'Redo', 'Layout', 'Run', 'ReadOnly'] },
            status: { text: '', kind: 'ok' },
            workflowJson: '',
            saved: '',
            loading: false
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
            getDesigner(this.$refs.workflowDesigner).loadWorkflow(saveLoadWorkflow()).then(() => {
                this.saved = getDesigner(this.$refs.workflowDesigner).saveWorkflow();
                this.workflowJson = this.saved;
                this.status = { text: 'All changes are saved.', kind: 'ok' };
            });
        },
        load: function (source: string | File, label: string): void {
            this.loading = true;
            getDesigner(this.$refs.workflowDesigner).loadWorkflow(source).then(() => {
                this.workflowJson = getDesigner(this.$refs.workflowDesigner).saveWorkflow();
                this.status = { text: label + ' All changes are saved.', kind: 'ok' };
            }).catch((error: { code: string; message: string }) => {
                this.status = { text: 'The workflow could not be loaded (' + error.code + '): ' + error.message, kind: 'error' };
            }).then(() => { this.loading = false; });
        },
        onChanged: function (): void {
            if (!this.loading) {
                this.status = { text: 'Unsaved changes.', kind: 'dirty' };
            }
        },
        save: function (): void {
            this.saved = getDesigner(this.$refs.workflowDesigner).saveWorkflow();
            this.workflowJson = this.saved;
            this.status = { text: 'Saved at ' + new Date().toLocaleTimeString() + '.', kind: 'ok' };
        },
        revert: function (): void {
            this.load(this.saved, 'Reverted to the last saved version.');
        },
        loadJson: function (): void {
            this.load(this.workflowJson, 'Workflow loaded from JSON.');
        },
        download: function (): void {
            const link: HTMLAnchorElement = document.createElement('a');
            link.href = URL.createObjectURL(new Blob([getDesigner(this.$refs.workflowDesigner).saveWorkflow()], { type: 'application/json' }));
            link.download = 'newsletter-signup.json';
            link.click();
            URL.revokeObjectURL(link.href);
        },
        openFile: function (): void {
            (this.$refs.fileInput as HTMLInputElement).click();
        },
        fileChanged: function (): void {
            const input = this.$refs.fileInput as HTMLInputElement;
            if (input.files && input.files[0]) {
                this.load(input.files[0], 'Opened ' + input.files[0].name + '.');
                input.value = '';
            }
        }
    }
});
</script>
