<template>
<div class="control-pane">
<div class="col-lg-12 control-section">
<div class="wf-layout">
<div class="wf-designer" @keydown.capture="onKey">
<ejs-workflowdesigner
    :notificationRequested="simulatedNotify"
    style="border: 1px solid #e5e7eb;"
    id="workflow"
    ref="workflowDesigner"
    height="620px"
    :created="onCreated" />
</div>
<aside class="wf-panel wf-panel-wide wf-panel-scroll" aria-label="Keyboard shortcuts">
<span class="wf-label">Keyboard Shortcuts</span>
<p class="wf-status is-info" role="status" aria-live="polite">{{ last || 'Click the canvas and press a shortcut.' }}</p>
<table class="kbd-table" v-for="group in groups" :key="group">
<caption>{{ group }}</caption>
<tbody>
<tr v-for="item in shortcutsOf(group)" :key="item.id" :class="active === item.id ? 'is-active' : ''">
<td>
<template v-for="(combo, row) in item.keys" :key="row">
<span v-if="row > 0" class="kbd-plus">or</span>
<template v-for="(key, index) in combo" :key="index">
<span v-if="index > 0" class="kbd-plus">+</span>
<kbd class="kbd-key">{{ key }}</kbd>
</template>
</template>
</td>
<td>{{ item.action }}</td>
</tr>
</tbody></table>
</aside>
</div>
</div>
<div id="action-description">
<p>This sample demonstrates the keyboard support of the Vue Workflow Designer. An expense-report workflow can be built and run without a mouse, with a shortcut reference that highlights each shortcut you press.</p>
</div>
<div id="description">
<p>Keyboard shortcuts support editing, navigation, zoom, workflow execution, and file operations. Each toolbar command has an accessible name for screen readers and displays its shortcut in the tooltip. Shortcuts are disabled when the workflow canvas is out of focus.</p>
<p>Select the canvas and use <strong>Alt + Arrow keys</strong> to navigate between steps. Press <strong>Enter</strong> to open the selected step in the Properties panel, <strong>Alt + N</strong> to add a step after it, or <strong>Ctrl + Enter</strong> to run or stop the workflow. The <strong>Keyboard Shortcuts</strong> panel highlights the corresponding command when a shortcut is used.</p>
</div>
</div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import { WorkflowDesignerComponent } from '@syncfusion/ej2-vue-workflow-designer';
import { getDesigner } from './designer-ref';
import type { WorkflowNotification, WorkflowNotificationRequestedEventArgs } from '@syncfusion/ej2-workflow-designer';
import { KEYBOARD_SHORTCUTS, accessibilityWorkflow, Shortcut } from './data-source';
import './workflow-sample-layout.css';

export default defineComponent({
    name: 'KeyboardAccessibility',
    components: {
        'ejs-workflowdesigner': WorkflowDesignerComponent
    },
    data: function () {
        return {
            active: '',
            last: '',
            timer: 0,
            groups: ['Execution', 'Editing', 'Navigation', 'View', 'File']
        };
    },
    beforeUnmount: function (): void {
        window.clearTimeout(this.timer);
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
            getDesigner(this.$refs.workflowDesigner).loadWorkflow(accessibilityWorkflow());
        },
        matchShortcut: function (event: KeyboardEvent): string {
            // Returns the id of the shortcut a key press triggers, or an empty string.
        const ctrl: boolean = event.ctrlKey || event.metaKey;
        const key: string = event.key.length === 1 ? event.key.toLowerCase() : event.key;
        if (ctrl && !event.altKey) {
            if (key === 'Enter') { return 'execute'; }
            if (key === 'z') { return event.shiftKey ? 'redo' : 'undo'; }
            if (key === 'y') { return 'redo'; }
            if (key === 'l') { return 'lock'; }
            if (key === 'Backspace' || key === 'Delete') { return 'clear'; }
            if (key === '+' || key === '=') { return 'zoomin'; }
            if (key === '-' || key === '_') { return 'zoomout'; }
            if (key === '0') { return 'reset'; }
            if (key === '1') { return 'fit'; }
            if (key === 's') { return 'export'; }
            if (key === 'o') { return 'import'; }
            return '';
        }
        if (event.altKey && !ctrl) {
            if (key === 'n') { return 'next'; }
            if (/^Arrow(Left|Right|Up|Down)$/.test(key)) { return 'move'; }
            return '';
        }
        if (event.shiftKey) {
            if (key === 's') { return 'note'; }
            if (key === 'a') { return 'arrange'; }
            return '';
        }
        switch (key) {
            case 'Delete': return 'delete';
            case 'Enter': return 'open';
            case 's': return 'select';
            case 'p': return 'pan';
            default: return '';
        }
        },
        shortcutsOf: function (group: string): Shortcut[] {
            return KEYBOARD_SHORTCUTS.filter((item: Shortcut) => item.group === group);
        },
        onKey: function (keyboardEvent: KeyboardEvent): void {
            const target = keyboardEvent.target as HTMLElement;
            if (/^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName) || target.closest('.e-dialog')) {
                return;
            }
            const shortcutId: string = this.matchShortcut(keyboardEvent);
            if (!shortcutId) {
                return;
            }
            const shortcut: Shortcut = KEYBOARD_SHORTCUTS.filter((item: Shortcut) => item.id === shortcutId)[0];
            this.active = shortcutId;
            this.last = shortcut.keys[0].join(' + ') + ': ' + shortcut.action;
            window.clearTimeout(this.timer);
            this.timer = window.setTimeout(() => { this.active = ''; }, 1500);
        }
    }
});
</script>
