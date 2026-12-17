<template>
    <div class="col-lg-12 control-section">
        <div class="primitive-prompt-input">
            <div class="demo-layout">
                <section class="demo-chat" aria-label="Chat">
                    <div class="demo-thread" id="thread" ref="thread" aria-live="polite">
                        <p class="demo-empty" id="empty" v-if="messages.length === 0">Type a message, press Enter, attach a file, drop one on the card or try the microphone.</p>
                        <div v-for="message in messages" :key="message.id" class="demo-msg" :data-role="message.role">{{ message.text }}<small v-if="message.meta">{{ message.meta }}</small></div>
                    </div>
                    <div id="prompt" ref="prompt"></div>
                </section>
            </div>
        </div>
    </div>
    <div id="action-description">
        <p>This sample demonstrates the Prompt Input primitive, a chat composer with attachments, dictation and a send-to-stop cycle.</p>
    </div>
    <div id="description">
        <p>In this example, the <code>PromptInputPrimitive</code> is a composer with auto-grow, attachments with upload progress, dictation, drag and drop, a character counter and events such as <code>beforeSend</code>, <code>beforeStop</code> and <code>attachmentAdd</code>. The application owns <code>status</code>: send a message to see it move through Submitted and Streaming and back to Ready.</p>
    </div>
</template>
<script>
import { PromptInputPrimitive } from '@syncfusion/ej2-vue-interactive-chat';

const SAMPLE_REPLY = 'Here is a short summary. APAC grew fastest this quarter, North America stayed on plan and LATAM ' +
    'fell short of its target. I can break it down by month or by product line if that helps.';

export default {
    data: function () {
        return { messages: [] };
    },
    mounted: function () {
        // Primitives, timers and counters are kept off the reactive data.
        this.replyTimer = 0;
        this.sendTimer = 0;
        this.uploadTimers = [];
        this.messageCounter = 0;
        const vm = this;

        this.prompt = new PromptInputPrimitive({
            placeholder: 'Ask about this quarter\'s numbers',
            mode: 'Multi',
            minRows: 2,
            allowAttachments: true,
            allowedTypes: 'image/*,.pdf,.xlsx,.csv',
            maxAttachments: 5,
            maxFileSize: 5242880,
            showCounter: true,
            maxLength: 400,
            beforeSend: function (args) {
                const names = args.payload.attachments.map(function (item) { return item.name; }).join(', ');
                vm.addMessage('user', args.payload.text, names ? 'Attached: ' + names : '');
                vm.setStatus('Submitted');
                window.clearTimeout(vm.sendTimer);
                vm.sendTimer = window.setTimeout(vm.streamReply, 400);
            },
            beforeStop: function () {
                window.clearInterval(vm.replyTimer);
                vm.setStatus('Ready');
            },
            attachmentAdd: function (args) {
                args.attachment.status = 'Uploading';
                args.attachment.progress = 0;
                const id = args.attachment.id;
                let progress = 0;
                const ticker = window.setInterval(function () {
                    progress += 20;
                    if (!vm.prompt || !vm.prompt.attachments.some(function (item) { return item.id === id; })) {
                        window.clearInterval(ticker);
                    } else if (progress >= 100) {
                        window.clearInterval(ticker);
                        vm.prompt.updateAttachment(id, { status: 'Ready', progress: 100 });
                    } else {
                        vm.prompt.updateAttachment(id, { status: 'Uploading', progress: progress });
                    }
                }, 300);
                vm.uploadTimers.push(ticker);
            }
        });
        this.prompt.appendTo(this.$refs.prompt);
    },
    beforeUnmount: function () {
        window.clearInterval(this.replyTimer);
        window.clearTimeout(this.sendTimer);
        this.uploadTimers.forEach(function (id) { window.clearInterval(id); });
        this.uploadTimers = [];
        if (this.prompt && !this.prompt.isDestroyed) { this.prompt.destroy(); }
        this.prompt = null;
    },
    methods: {
        setStatus: function (value) {
            this.prompt.status = value;
        },
        addMessage: function (role, text, meta) {
            this.messageCounter++;
            const message = { id: this.messageCounter, role: role, text: text, meta: meta };
            this.messages.push(message);
            this.scrollThread();
            return message;
        },
        scrollThread: function () {
            this.$nextTick(() => {
                const thread = this.$refs.thread;
                if (thread) { thread.scrollTop = thread.scrollHeight; }
            });
        },
        streamReply: function () {
            window.clearInterval(this.replyTimer);
            const words = SAMPLE_REPLY.split(' ');
            this.addMessage('assistant', '');
            const index = this.messages.length - 1;
            let shown = 0;
            this.setStatus('Streaming');
            this.replyTimer = window.setInterval(() => {
                shown++;
                this.messages[index].text = words.slice(0, shown).join(' ');
                this.scrollThread();
                if (shown >= words.length) {
                    window.clearInterval(this.replyTimer);
                    this.setStatus('Ready');
                }
            }, 70);
        }
    }
};
</script>
<style>
    .primitive-prompt-input {
        max-width: 720px;
        margin: 0 auto;
    }
    .primitive-prompt-input .demo-layout {
        display: grid;
        grid-template-columns: minmax(0, 1fr);
        gap: 16px;
        align-items: start;
    }
    .primitive-prompt-input .demo-chat {
        display: grid;
        grid-template-rows: minmax(260px, 1fr) auto;
        gap: 12px;
        min-width: 0;
        padding: 12px;
    }
    .primitive-prompt-input .demo-thread {
        display: flex;
        flex-direction: column;
        gap: 8px;
        min-height: 260px;
        max-height: 360px;
        overflow-y: auto;
    }
    .primitive-prompt-input .demo-empty {
        margin: auto;
        font-size: 13px;
        color: #777;
        text-align: center;
    }
    .primitive-prompt-input .demo-msg {
        max-width: 85%;
        padding: 8px 12px;
        border-radius: 12px;
        font-size: 14px;
        line-height: 20px;
        white-space: pre-wrap;
        overflow-wrap: anywhere;
    }
    .primitive-prompt-input .demo-msg[data-role="user"] {
        align-self: flex-end;
        background: #e8e1f5;
        color: #1c1b1f;
    }
    .primitive-prompt-input .demo-msg[data-role="assistant"] {
        align-self: flex-start;
        border: 1px solid #e0e0e0;
    }
    .primitive-prompt-input .demo-msg small {
        display: block;
        margin-top: 4px;
        opacity: .7;
        font-size: 12px;
    }
</style>
