<template>
    <div class="col-lg-12 control-section">
        <div class="primitive-agent-selector">
            <section class="demo-section">
                <h4>Agent selector in a composer, next to the model selector</h4>
                <div class="demo-composer">
                    <textarea id="prompt" ref="prompt" rows="3" placeholder="Ask anything" aria-label="Message"></textarea>
                    <div class="demo-composer-footer">
                        <div class="demo-pickers"><div id="agent" ref="agent"></div><div id="model" ref="model"></div></div>
                        <button type="button" class="e-btn" id="send" @click="onSend">Send</button>
                    </div>
                </div>
            </section>
        </div>
    </div>
    <div id="action-description">
        <p>This sample demonstrates the Agent Selector primitive, a dropdown that lets users choose which agent handles a chat message.</p>
    </div>
    <div id="description">
        <p>In this example, the <code>AgentSelectorPrimitive</code> lists agents with their role, model, capabilities and availability. The application owns the selection through <code>value</code> and receives the <code>change</code> event. Here it sits in a composer next to a <code>ModelSelectorPrimitive</code>; both triggers share the same height and radius. Pick an agent, type a message and select Send.</p>
    </div>
</template>
<script>
import { AgentSelectorPrimitive, ModelSelectorPrimitive } from '@syncfusion/ej2-vue-interactive-chat';

export default {
    mounted: function () {
        this.agents = new AgentSelectorPrimitive({
            agents: [
                { id: 'general', name: 'General assistant', role: 'Answers everyday questions', model: 'Claude Sonnet', capabilities: ['Chat'] },
                { id: 'research', name: 'Research agent', role: 'Finds and summarizes sources', model: 'Claude Opus',
                    capabilities: ['Web search', 'Files', 'Charts'] },
                { id: 'code', name: 'Code reviewer', role: 'Reviews pull requests', model: 'Claude Sonnet', availability: 'Busy',
                    availabilityText: '3 tasks queued', capabilities: ['Code', 'Tools'] }
            ],
            value: 'general'
        });
        this.agents.appendTo(this.$refs.agent);

        this.models = new ModelSelectorPrimitive({
            models: [{ id: 'sonnet', name: 'Claude Sonnet', info: 'Balanced' }, { id: 'opus', name: 'Claude Opus', info: 'Most capable' }],
            value: 'sonnet'
        });
        this.models.appendTo(this.$refs.model);
    },
    beforeUnmount: function () {
        if (this.agents) { this.agents.destroy(); this.agents = null; }
        if (this.models) { this.models.destroy(); this.models = null; }
    },
    methods: {
        onSend: function () {
            this.$refs.prompt.value = '';
        }
    }
};
</script>
<style>
    .primitive-agent-selector {
        max-width: 720px;
        margin: 0 auto;
    }
    .primitive-agent-selector .demo-section {
        margin-bottom: 32px;
    }
    .primitive-agent-selector .demo-composer {
        border: 1px solid #c8c8c8;
        border-radius: 12px;
        padding: 8px;
        max-width: 640px;
    }
    .primitive-agent-selector .demo-composer textarea {
        width: 100%;
        box-sizing: border-box;
        border: 0;
        resize: none;
        font: inherit;
        outline: none;
    }
    .primitive-agent-selector .demo-composer-footer {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
    }
    .primitive-agent-selector .demo-pickers {
        display: flex;
        gap: 8px;
        flex-wrap: wrap;
    }
</style>
