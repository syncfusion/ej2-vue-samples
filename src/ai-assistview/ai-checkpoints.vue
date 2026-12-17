<template>
    <div class="col-lg-12 control-section">
        <div class="checkpoints-aiassistview">
            <ejs-aiassistview
                id="aiAssistView"
                ref="aiAssistView"
                conversationStorage="Memory"
                layout="Full"
                :showHeader="true"
                :showCheckpoints="true"
                :promptSuggestions="suggestions"
                :promptRequest="onPromptRequest"
                :checkpointRestore="onCheckpointRestore"
                :stopRespondingClick="stopResponding"
                bannerTemplate="bannerTemplate" :showConversationHistory="true">
                <template v-slot:bannerTemplate>
                    <div class="banner-content">
                        <div class="e-icons e-redo"></div>
                        <h3>Checkpoints</h3>
                        <p>A restore point is saved before each README edit. Restore puts the document back.</p>
                    </div>
                </template>
            </ejs-aiassistview>
        </div>
    </div>
    <div id="action-description">
        <p>This sample demonstrates checkpoints in the AI AssistView control. A restore point is recorded before each README edit, and Restore puts the document back.</p>
    </div>
    <div id="description">
        <p>In this example, send a suggestion to edit an in-memory README. <code>addCheckpoint</code> saves the document before each change, and <code>addDiff</code> shows the edit. <code>showCheckpoints</code> and <code>showHeader</code> keep those restore points available from the header. Restore raises <code>checkpointRestore</code>, which writes the saved text back. The assistant reply comes from the AI service through <code>addPromptResponse</code>.</p>
        <p><a target="_blank" href="https://ej2.syncfusion.com/vue/documentation/api/ai-assistview#promptrequest">promptRequest</a> handles the prompt, and <code>stopRespondingClick</code> aborts the request. <a target="_blank" href="https://ej2.syncfusion.com/vue/documentation/api/ai-assistview#bannertemplate">bannerTemplate</a> customizes the banner, and <a target="_blank" href="https://ej2.syncfusion.com/vue/documentation/api/ai-assistview#promptsuggestions">promptSuggestions</a> offers the README edits. <code>conversationStorage</code> set to <code>Memory</code> keeps the conversation for the session.</p>
    </div>
</template>
<script>
import { AIAssistViewComponent } from '@syncfusion/ej2-vue-interactive-chat';
import { getOpenAIModelAssistview } from '../common/ai-service';

export default {
    components: { 'ejs-aiassistview': AIAssistViewComponent },
    data: function () {
        return {
            suggestions: [
                'Rewrite the title, then add a features list',
                'Make the README friendlier'
            ],
            readme: 'Welcome to Trailhop\n\nTrailhop helps you find hiking trails near you, plan routes with friends and track your progress.',
            snapshots: {},
            snapshotCount: 0,
            abortController: null
        };
    },
    methods: {
        saveCheckpoint: function (label) {
            const assistView = this.$refs.aiAssistView.ej2Instances;
            this.snapshotCount += 1;
            const id = 'readme-' + this.snapshotCount;
            this.snapshots[id] = this.readme;
            assistView.addCheckpoint(label, id);
            return id;
        },
        applyEdit: function (change, text) {
            const assistView = this.$refs.aiAssistView.ej2Instances;
            const before = this.readme;
            this.saveCheckpoint('Before: ' + change);
            this.readme = text;
            assistView.addDiff({ path: 'README.md', before: before, after: this.readme });
        },
        onPromptRequest: async function (args) {
            const assistView = this.$refs.aiAssistView.ej2Instances;
            this.abortController = new AbortController();
            const prompt = (args.prompt || '').toLowerCase();
            if (prompt.indexOf('title') !== -1 || prompt.indexOf('features') !== -1) {
                this.applyEdit('rewrite the title', 'Trailhop\n\nFind hiking trails near you, plan routes with friends and track your progress.');
                this.applyEdit('add a features list', this.readme + '\n\nFeatures\n- Nearby trail search\n- Shared route planning\n- Progress tracking');
            } else if (prompt.indexOf('friend') !== -1) {
                this.applyEdit('make the README friendlier', 'Welcome to Trailhop\n\nTrailhop is a friendly way to find hiking trails near you, plan routes with friends and track your progress.');
            }
            const result = await getOpenAIModelAssistview(args, this.abortController);
            if (result && result.response) {
                assistView.addCheckpoint('Response ready');
                assistView.addPromptResponse(result.response, true);
            }
            assistView.promptSuggestions = this.suggestions;
        },
        onCheckpointRestore: function (args) {
            if (!args || this.snapshots[args.checkpointId] === undefined) {
                if (args) {
                    args.cancel = true;
                }
                return;
            }
            this.readme = this.snapshots[args.checkpointId];
        },
        stopResponding: function () {
            if (this.abortController) {
                this.abortController.abort();
            }
        }
    }
};
</script>
<style>
    .checkpoints-aiassistview {
        height: 620px;
        width: 70vw;
        margin: 0 auto;
    }
    .checkpoints-aiassistview .banner-content .e-redo:before {
        font-size: 35px;
    }
    @media only screen and (max-width: 750px) {
        .checkpoints-aiassistview {
            width: 100%;
        }
    }
</style>
