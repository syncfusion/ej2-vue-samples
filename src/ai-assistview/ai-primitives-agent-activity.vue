<template>
    <div class="col-lg-12 control-section">
        <div class="primitive-agent-activity">
            <section class="demo-section">
                <h4>Simulated run</h4>
                <p>The demo owns status. Pause, Resume, Stop, Retry and Review only raise events.</p>
                <p>
                    <button type="button" class="e-btn" id="restart" @click="startRun(false)">Restart</button>
                    <button type="button" class="e-btn" id="fail" @click="startFailure()">Simulate failure</button>
                </p>
                <div id="live" ref="live"></div>
                <div id="approval" ref="approvalHost" hidden></div>
            </section>
        </div>
    </div>
    <div id="action-description">
        <p>This sample demonstrates the Agent Activity primitive, which shows the live status, steps and progress of an agent run.</p>
    </div>
    <div id="description">
        <p>In this example, the <code>AgentActivityPrimitive</code> shows the run status, queue position, steps and elapsed time. The application owns the status; the Pause, Resume, Stop, Retry and Review buttons only raise the <code>pause</code>, <code>resume</code>, <code>stop</code>, <code>retry</code> and <code>review</code> events. In this sample, Review opens an <code>ApprovalCardPrimitive</code> and its decision continues or cancels the run. The second section shows one card for every status.</p>
    </div>
</template>
<script>
import { AgentActivityPrimitive, ApprovalCardPrimitive } from '@syncfusion/ej2-vue-interactive-chat';

const SCRIPT = [
    { label: 'Search', status: 'Pending' },
    { label: 'Check order history', status: 'Pending' },
    { label: 'Draft the reply', status: 'Pending' }
];

export default {
    mounted: function () {
        // Primitives and timers are kept off the reactive data so Vue does not proxy them.
        this.approval = null;
        this.timer = 0;
        this.resolveTimer = 0;
        this.failing = false;
        const vm = this;
        this.live = new AgentActivityPrimitive({
            agentName: 'Support agent', status: 'Queued', runId: 'live',
            queuePosition: 2, queueLength: 3, allowPause: true, allowStop: true, allowRetry: true,
            showSteps: true, showProgress: false, steps: SCRIPT.slice(),
            pause: function () { vm.pauseRun(); },
            resume: function () { vm.resumeRun(); },
            stop: function () { vm.finish('Cancelled'); },
            retry: function () { vm.startFailure(); },
            review: function () { vm.openApproval(vm.live); }
        }, this.$refs.live);
        this.startRun(false);
    },
    beforeUnmount: function () {
        window.clearTimeout(this.timer);
        window.clearTimeout(this.resolveTimer);
        if (this.approval && !this.approval.isDestroyed) {
            this.approval.destroy();
        }
        this.approval = null;
        if (this.live && !this.live.isDestroyed) {
            this.live.destroy();
        }
        this.live = null;
    },
    methods: {
        startRun: function (fail) {
            this.failing = fail;
            window.clearTimeout(this.timer);
            this.closeApproval();
            this.live.setProperties({
                status: 'Queued', queuePosition: 2, queueLength: 3, steps: SCRIPT.slice(),
                startedAt: null, pausedAt: null, pausedTotalMs: 0, durationMs: null, errorText: ''
            });
            this.timer = window.setTimeout(() => { this.enterRunning(0); }, 1500);
        },
        startFailure: function () {
            this.startRun(true);
        },
        enterRunning: function (index) {
            const live = this.live;
            live.setProperties({
                status: 'Running', startedAt: live.startedAt || Date.now(), pausedAt: null,
                steps: this.mark(index, 'Active')
            });
            if (this.failing && index === 1) {
                this.timer = window.setTimeout(() => { this.finish('Failed'); }, 1500);
                return;
            }
            if (index === 1) {
                this.timer = window.setTimeout(() => { this.waitForApproval(); }, 1500);
                return;
            }
            this.timer = window.setTimeout(() => { this.advance(index); }, 1500);
        },
        advance: function (index) {
            const next = this.mark(index, 'Completed');
            if (index + 1 < next.length) {
                this.live.steps = next;
                this.live.dataBind();
                this.enterRunning(index + 1);
                return;
            }
            this.live.steps = next;
            this.finish('Completed');
        },
        waitForApproval: function () {
            this.live.setProperties({
                status: 'Waiting', waitReason: 'Approval', steps: this.mark(1, 'Active'),
                waitMessage: 'The agent needs your approval to send the reply.'
            });
            this.openApproval(this.live);
        },
        pauseRun: function () {
            window.clearTimeout(this.timer);
            this.live.setProperties({ status: 'Paused', pausedAt: Date.now() });
        },
        resumeRun: function () {
            const pausedAt = this.live.pausedAt;
            const extra = pausedAt ? Date.now() - pausedAt : 0;
            this.live.setProperties({ status: 'Running', pausedAt: null, pausedTotalMs: (this.live.pausedTotalMs || 0) + extra });
            this.timer = window.setTimeout(() => { this.advance(1); }, 1500);
        },
        finish: function (status) {
            window.clearTimeout(this.timer);
            this.closeApproval();
            const stepsNow = status === 'Failed' ? this.mark(1, 'Failed') : this.mark(-1, null);
            this.live.setProperties({
                status: status, steps: stepsNow, pausedAt: null,
                durationMs: this.live.elapsedMs() || 1000,
                errorText: status === 'Failed' ? 'order service timed out' : ''
            });
        },
        mark: function (index, status) {
            const copy = [];
            const current = this.live.steps || [];
            for (let i = 0; i < current.length; i++) {
                copy.push({ label: current[i].label, status: i === index ? status : current[i].status });
            }
            return copy;
        },
        openApproval: function (owner) {
            this.closeApproval();
            const host = this.$refs.approvalHost;
            this.approval = new ApprovalCardPrimitive({
                title: 'Send the reply', risk: 'Medium', reason: 'The agent needs your approval to send the reply.',
                args: { to: 'customer@contoso.com', subject: 'Your order' },
                preview: { type: 'Command', command: 'send-reply --order 1042' },
                decision: (args) => { this.resolve(owner, args); }
            }, host);
            host.hidden = false;
        },
        resolve: function (owner, args) {
            if (this.approval && !this.approval.isDestroyed) {
                this.approval.setProperties({
                    state: args.decision === 'Reject' ? 'Rejected' : 'Approved',
                    resolution: { decision: args.decision, by: 'Demo user', at: Date.now(), reason: args.reason }
                });
            }
            this.resolveTimer = window.setTimeout(() => {
                this.closeApproval();
                if (owner === this.live) {
                    if (args.decision === 'Reject') {
                        this.live.errorText = args.reason || 'The reply was rejected.';
                        this.finish('Cancelled');
                        return;
                    }
                    this.live.steps = this.mark(1, 'Completed');
                    this.enterRunning(2);
                } else {
                    owner.status = args.decision === 'Reject' ? 'Cancelled' : 'Running';
                    owner.errorText = args.decision === 'Reject' ? (args.reason || 'Rejected') : '';
                    owner.dataBind();
                }
            }, 600);
        },
        closeApproval: function () {
            if (this.approval && !this.approval.isDestroyed) {
                this.approval.destroy();
            }
            this.approval = null;
            if (this.$refs.approvalHost) {
                this.$refs.approvalHost.hidden = true;
            }
        }
    }
};
</script>
<style>
    .primitive-agent-activity {
        max-width: 720px;
        margin: 0 auto;
    }
    .primitive-agent-activity .demo-section {
        margin-bottom: 32px;
    }
    .primitive-agent-activity .demo-list {
        display: flex;
        flex-direction: column;
        gap: 12px;
    }
</style>
