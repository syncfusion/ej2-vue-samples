<template>
    <div class="col-lg-12 control-section">
        <div class="primitive-approval-card">
            <section class="demo-section">
                <h4>Send email</h4>
                <div id="email" ref="email"></div>
            </section>
        </div>
    </div>
    <div id="action-description">
        <p>This sample demonstrates the Approval Card primitive, which asks the user to approve, edit or reject an action an agent wants to take.</p>
    </div>
    <div id="description">
        <p>In this example, the <code>ApprovalCardPrimitive</code> shows the risk, reason, affected items and a preview (Fields, Diff or Command) of the proposed action. Users can edit the arguments as fields, a selection or JSON, and then approve or reject. The application owns <code>state</code>: a simulated backend receives the <code>decision</code> event, waits, and then sets <code>state</code> and <code>resolution</code>.</p>
    </div>
</template>
<script>
import { ApprovalCardPrimitive } from '@syncfusion/ej2-vue-interactive-chat';

export default {
    mounted: function () {
        this.timers = [];
        this.email = new ApprovalCardPrimitive({
            title: 'Send email', subtitle: 'Support agent', risk: 'Medium', approveText: 'Send',
            reason: 'The customer asked for a refund confirmation.',
            affectedItems: [{ id: 'ana', label: 'ana@contoso.com', description: 'Recipient' }],
            args: { to: 'ana@contoso.com', subject: 'Your refund', body: 'Hi Ana,\n\nYour refund of $42.00 was issued today.\n\nBest regards' },
            preview: { type: 'Fields', fields: [{ label: 'To', key: 'to' }, { label: 'Subject', key: 'subject' }], bodyKey: 'body' },
            edit: (args) => {
                if (args.action === 'Apply' && !args.cancel && this.email.affectedItems && this.email.affectedItems[0]) {
                    this.email.affectedItems[0].label = String(args.args.to);
                }
            },
            editMode: 'Fields',
            editableFields: [
                { key: 'to', label: 'To', required: true, pattern: '^\\S+@\\S+\\.\\S+$' },
                { key: 'subject', label: 'Subject', required: true },
                { key: 'body', label: 'Body', type: 'MultilineText' }
            ],
            resolvedText: { Approved: 'Sent' },
            decision: (args) => { this.backend(this.email, args); }
        }, this.$refs.email);
    },
    beforeUnmount: function () {
        this.timers.forEach((id) => { window.clearTimeout(id); });
        this.timers = [];
        if (this.email && !this.email.isDestroyed) { this.email.destroy(); }
        this.email = null;
    },
    methods: {
        // Simulates the backend: after a short delay, records the decision on the card.
        backend: function (card, args) {
            this.timers.push(window.setTimeout(() => {
                if (card.isDestroyed) {
                    return;
                }
                card.setProperties({
                    state: args.decision === 'Reject' ? 'Rejected' : 'Approved',
                    resolution: { decision: args.decision, by: 'Ana Trujillo', at: Date.now(), reason: args.reason, edited: args.edited }
                });
            }, 900));
        }
    }
};
</script>
<style>
    .primitive-approval-card {
        max-width: 720px;
        margin: 0 auto;
    }
    .primitive-approval-card .demo-section {
        margin-bottom: 32px;
    }
</style>
