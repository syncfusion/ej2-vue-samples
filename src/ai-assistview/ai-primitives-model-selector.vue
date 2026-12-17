<template>
    <div class="col-lg-12 control-section">
        <div class="primitive-model-selector">
            <section class="demo-section">
                <h4>Model selector in a composer</h4>
                <div class="demo-composer">
                    <textarea id="prompt" ref="prompt" rows="3" placeholder="Ask anything" aria-label="Message"></textarea>
                    <div class="demo-composer-footer">
                        <div id="model" ref="model"></div>
                        <button type="button" class="e-btn" id="send" @click="onSend">Send</button>
                    </div>
                </div>
            </section>
        </div>
    </div>
    <div id="action-description">
        <p>This sample demonstrates the Model Selector primitive, a dropdown trigger for choosing the model and thinking level in a chat composer.</p>
    </div>
    <div id="description">
        <p>In this example, the <code>ModelSelectorPrimitive</code> lists models with a short <code>info</code> line and per-model <code>thinkingLevels</code>, and the application owns <code>value</code>. Choose a model and thinking level, type a message and select Send.</p>
    </div>
</template>
<script>
import { ModelSelectorPrimitive } from '@syncfusion/ej2-vue-interactive-chat';

export default {
    mounted: function () {
        this.selector = new ModelSelectorPrimitive({
            models: [
                { id: 'sonnet', name: 'Claude Sonnet', info: 'Balanced', thinkingLevels: ['Low', 'Med', 'High'], defaultThinking: 'Med' },
                { id: 'opus', name: 'Claude Opus', info: 'Most capable', thinkingLevels: ['Low', 'High'] }
            ],
            value: 'sonnet',
            thinking: 'Med'
        });
        this.selector.appendTo(this.$refs.model);
    },
    beforeUnmount: function () {
        if (this.selector) { this.selector.destroy(); this.selector = null; }
    },
    methods: {
        onSend: function () {
            this.$refs.prompt.value = '';
        }
    }
};
</script>
<style>
    .primitive-model-selector {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 32px;
        min-height: 340px;
    }
    .primitive-model-selector .demo-section {
        width: 640px;
        max-width: 100%;
    }
    .primitive-model-selector .demo-composer {
        border: 1px solid #c8c8c8;
        border-radius: 12px;
        padding: 8px;
        max-width: 640px;
    }
    .primitive-model-selector .demo-composer textarea {
        width: 100%;
        box-sizing: border-box;
        border: 0;
        resize: none;
        font: inherit;
        outline: none;
    }
    .primitive-model-selector .e-modelselector-trigger {
        min-height: 36px;
        padding: 0 12px;
        border: 1px solid #c8c8c8;
        border-radius: 12px;
        box-sizing: border-box;
    }
    .primitive-model-selector .demo-composer-footer {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
    }
</style>
