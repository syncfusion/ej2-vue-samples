<template>
    <div class="col-lg-12 control-section">
        <div class="primitive-tool-call">
            <section class="demo-section">
                <h4>Live flow</h4>
                <p>Pending, Awaiting Approval (Accept or Reject), Responded, Running, then Completed or Denied.</p>
                <div class="demo-controls">
                    <button type="button" class="e-btn" id="restart" @click="startFlow">Restart the flow</button>
                </div>
                <div id="live" ref="live"></div>
            </section>
            <section class="demo-section">
                <h4>Error and Denied</h4>
                <div class="demo-list">
                    <div id="error-call" ref="errorCall"></div>
                    <div id="denied-call" ref="deniedCall"></div>
                </div>
            </section>
            <section class="demo-section">
                <h4>Gallery: one card per status</h4>
                <div class="demo-list" id="gallery" ref="gallery"></div>
            </section>
        </div>
    </div>
    <div id="action-description">
        <p>This sample demonstrates the Tool Call primitive, which shows an agent tool call with its input, approval, progress and result.</p>
    </div>
    <div id="description">
        <p>In this example, the <code>ToolCallPrimitive</code> displays one tool call in a status such as Pending, AwaitingApproval, Running, Completed, Error, Denied or Cancelled. The application owns <code>status</code> and <code>approval</code>; the control only raises events such as <code>approvalResponse</code>, <code>statusChange</code>, <code>retry</code> and <code>cancel</code>. The live flow walks through approval, running and completion, and the gallery shows one card per status.</p>
    </div>
</template>
<script>
import { ToolCallPrimitive } from '@syncfusion/ej2-vue-interactive-chat';

const INPUT = {
    database: 'analytics',
    query: 'SELECT id, name, email FROM users WHERE active = true LIMIT 3',
    apiKey: 'demo-key-value'
};
const MESSAGE = 'This tool will execute a query on the production database.';
const ROWS = [
    { 'User ID': 1, 'Name': 'John Doe', 'Email': 'john@example.com' },
    { 'User ID': 2, 'Name': 'Jane Smith', 'Email': 'jane@example.com' },
    { 'User ID': 3, 'Name': 'Bob Wilson', 'Email': 'bob@example.com' }
];
const STATUSES = ['Pending', 'AwaitingApproval', 'Responded', 'Running', 'Completed', 'Error', 'Denied', 'Cancelled'];

export default {
    mounted: function () {
        this.live = null;
        this.timers = [];
        this.cards = [];

        // Gallery: one card per status, each with toolName 'database_query'.
        const gallery = this.$refs.gallery;
        STATUSES.forEach((status) => {
            const host = document.createElement('div');
            gallery.appendChild(host);
            this.cards.push(new ToolCallPrimitive({
                toolName: 'database_query',
                status: status,
                input: status === 'Pending' ? null : INPUT,
                approval: {
                    id: 'gallery-' + status, message: MESSAGE,
                    approved: status === 'Denied' ? false : (status === 'Pending' || status === 'AwaitingApproval' ? null : true)
                },
                output: status === 'Completed' ? ROWS : null,
                errorText: status === 'Error' ? 'Connection timeout: Unable to reach database server' : '',
                progressText: status === 'Running' ? 'Querying users' : '',
                durationMs: status === 'Completed' ? 1240 : null
            }, host));
        });

        // Error and Denied cards.
        this.cards.push(new ToolCallPrimitive({
            toolName: 'database_query', status: 'Error', input: INPUT, errorText: 'Connection timeout: Unable to reach database server',
            approval: { approved: true }, allowRetry: true, expanded: true
        }, this.$refs.errorCall));
        this.cards.push(new ToolCallPrimitive({
            toolName: 'database_query', status: 'Denied', input: INPUT, expanded: true,
            approval: { id: 'denied-1', approved: false, reason: 'Query could impact production performance' }
        }, this.$refs.deniedCall));

        this.startFlow();
    },
    beforeUnmount: function () {
        this.clearTimers();
        if (this.live && !this.live.isDestroyed) { this.live.destroy(); }
        this.live = null;
        this.cards.forEach((card) => { if (!card.isDestroyed) { card.destroy(); } });
        this.cards = [];
    },
    methods: {
        clearTimers: function () {
            this.timers.forEach((id) => { window.clearTimeout(id); });
            this.timers = [];
        },
        later: function (ms, action) {
            this.timers.push(window.setTimeout(action, ms));
        },
        startFlow: function () {
            this.clearTimers();
            if (this.live) {
                this.live.destroy();
            }
            const vm = this;
            this.live = new ToolCallPrimitive({
                toolName: 'database_query',
                serverName: 'mcp-postgres',
                status: 'Pending',
                allowCancel: true,
                approvalResponse: function (args) { vm.onApprovalResponse(args); },
                cancel: function () {
                    vm.live.setProperties({ status: 'Cancelled', durationMs: vm.live.startedAt ? Date.now() - vm.live.startedAt : null });
                }
            }, this.$refs.live);
            // The input streams in, then the backend asks for approval.
            this.later(600, () => { this.live.setProperties({ input: INPUT }); });
            this.later(1400, () => { this.live.setProperties({ status: 'AwaitingApproval', approval: { id: 'live-1', message: MESSAGE } }); });
        },
        onApprovalResponse: function (args) {
            const live = this.live;
            if (!args.approved) {
                live.setProperties({ approval: { approved: false, reason: 'Rejected by the user' }, status: 'Denied' });
                return;
            }
            live.setProperties({ approval: { approved: true }, status: 'Responded' });
            this.later(500, () => { live.setProperties({ status: 'Running', startedAt: Date.now(), progress: 0, progressText: 'Querying users' }); });
            this.later(1100, () => { live.setProperties({ progress: 45 }); });
            this.later(1700, () => { live.setProperties({ progress: 90 }); });
            this.later(2300, () => {
                live.setProperties({
                    status: 'Completed', output: ROWS, resultSummary: '3 rows', durationMs: Date.now() - live.startedAt, progress: null, progressText: ''
                });
            });
        }
    }
};
</script>
<style>
    .primitive-tool-call {
        max-width: 720px;
        margin: 0 auto;
    }
    .primitive-tool-call .demo-section {
        margin-bottom: 32px;
    }
    .primitive-tool-call .demo-list {
        display: flex;
        flex-direction: column;
        gap: 12px;
    }
    .primitive-tool-call .demo-controls {
        display: flex;
        flex-wrap: wrap;
        gap: 12px;
        align-items: center;
        margin-bottom: 12px;
    }
</style>
