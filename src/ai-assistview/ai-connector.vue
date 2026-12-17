<template>
    <div class="col-lg-12 control-section">
        <div class="connector-aiassistview">
            <ejs-aiassistview
                id="aiAssistView"
                ref="aiAssistView"
                conversationStorage="Memory"
                promptPlaceholder="Type @ for connectors or / for skills"
                :promptSuggestions="suggestions"
                :allowCustomConnectors="true"
                :connectors="connectors"
                :skills="skills"
                :mcpServers="mcpServers"
                :tools="tools"
                :promptRequest="onPromptRequest"
                :customConnectorAdd="onCustomConnectorAdd"
                :stopRespondingClick="stopResponding"
                bannerTemplate="bannerTemplate" :showConversationHistory="true">
                <template v-slot:bannerTemplate>
                    <div class="banner-content">
                        <div class="e-icons e-assistview-icon"></div>
                        <h3>AI Assistance</h3>
                        <p>Type @ for connectors or / for skills to get started.</p>
                    </div>
                </template>
            </ejs-aiassistview>
        </div>
    </div>
    <div id="action-description">
        <p>This sample demonstrates Skills and MCP connectors in the AI AssistView. Type <code>@</code> to mention a connector or <code>/</code> to apply a skill, and open the Skills & connectors view to enable connectors and set tool permissions.</p>
    </div>
    <div id="description">
        <p>In this example, connectors are tool groups the assistant can use. They appear in the <code>@</code> menu and in the Skills & connectors view. Skills are instruction sets applied with <code>/</code>.</p>
        <ul>
            <li><code>connectors</code> lists local tool groups. The World clock connector runs <code>get_local_time</code> in the browser.</li>
            <li><code>skills</code> lists instruction sets such as Explain simply and Code reviewer.</li>
            <li><code>mcpServers</code> lists remote MCP servers. DeepWiki is a public documentation server and needs no sign-in.</li>
            <li><code>allowCustomConnectors</code> lets users add their own remote MCP server from the Skills & connectors view.</li>
            <li><code>customConnectorAdd</code> confirms a user-added MCP server. <code>promptRequest</code> sends the prompt to the AI service with the selected skill and connector context.</li>
        </ul>
    </div>
</template>
<script>
import { AIAssistViewComponent } from '@syncfusion/ej2-vue-interactive-chat';
import { getOpenAIModelAssistview } from '../common/ai-service';

const skillCatalog = [
    { name: 'Explain simply', instructions: 'Explain for a beginner: short sentences, no jargon, one everyday analogy and one concrete example.' },
    { name: 'Code reviewer', instructions: 'Review the code: list issues by severity (bug, security, readability) with a fixed snippet for each.' },
    { name: 'Diagrammer', instructions: 'Answer with a Mermaid diagram in a mermaid code block and a two-sentence explanation.' }
];

export default {
    components: { 'ejs-aiassistview': AIAssistViewComponent },
    data: function () {
        return {
            suggestions: [
                '@World clock what time is it in Tokyo and Lima?',
                '/Explain simply what is an MCP connector?',
                '@DeepWiki how does routing work in the vercel/next.js repository?'
            ],
            connectors: [
                {
                    id: 'clock',
                    name: 'World clock',
                    glyph: 'WC',
                    color: '#0369a1',
                    description: 'Local time in any IANA time zone',
                    status: 'connected',
                    enabled: true,
                    transport: 'In browser',
                    tools: [{ id: 'get_local_time', description: 'Current date and time in an IANA time zone, for example Asia/Tokyo.', permission: 'allow' }]
                }
            ],
            skills: [
                { id: 'explain', name: 'Explain simply', description: 'Explains a topic for a newcomer.', instructions: skillCatalog[0].instructions, sample: 'Explain what an MCP connector is' },
                { id: 'code-review', name: 'Code reviewer', description: 'Reviews code for bugs, security and readability.', instructions: skillCatalog[1].instructions, sample: 'Review this function for bugs' },
                { id: 'diagram', name: 'Diagrammer', description: 'Turns processes into Mermaid diagrams.', instructions: skillCatalog[2].instructions, sample: 'Diagram how a prompt reaches an MCP server' }
            ],
            mcpServers: [
                { id: 'deepwiki', name: 'DeepWiki', url: 'https://mcp.deepwiki.com/mcp', glyph: 'DW', color: '#2563eb', description: 'Documentation of public GitHub repositories' }
            ],
            tools: [
                {
                    name: 'get_local_time',
                    connector: 'clock',
                    description: 'Current date and time in an IANA time zone, for example Asia/Tokyo.',
                    parameters: { type: 'object', properties: { timeZone: { type: 'string' } }, required: ['timeZone'] },
                    permission: 'allow',
                    execute: function (args) {
                        const zone = (args && args.timeZone) ? String(args.timeZone) : 'UTC';
                        try {
                            return {
                                kind: 'text',
                                text: new Date().toLocaleString('en-US', {
                                    timeZone: zone, weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit'
                                }) + ' (' + zone + ')'
                            };
                        } catch (e) {
                            return { kind: 'text', text: 'Unknown time zone "' + zone + '". Use an IANA name such as Asia/Tokyo.' };
                        }
                    }
                }
            ],
            abortController: null
        };
    },
    methods: {
        onCustomConnectorAdd: function (args) {
            args.status = 'connected';
        },
        mentionedNames: function (args) {
            const names = [];
            const list = (args && (args.mentions || args.mentionedItems)) || [];
            list.forEach(function (item) {
                let name = item && (item.name || item.text || item.id || item.connectorName);
                if (typeof item === 'string') {
                    name = item;
                }
                if (name && names.indexOf(name) < 0) {
                    names.push(name);
                }
            });
            ['World clock', 'DeepWiki', 'Explain simply', 'Code reviewer', 'Diagrammer'].forEach(function (name) {
                if (args && args.prompt && args.prompt.indexOf(name) > -1 && names.indexOf(name) < 0) {
                    names.push(name);
                }
            });
            return names;
        },
        buildSystemPrompt: function (args) {
            const mentions = this.mentionedNames(args);
            const parts = [
                'You are an AI assistant that uses skills and connectors.',
                'World clock is a local connector. Its get_local_time tool returns the current time in an IANA time zone.',
                'DeepWiki is a remote MCP connector at https://mcp.deepwiki.com/mcp for public GitHub documentation.',
                'When a skill is mentioned, follow its instructions. When a connector is mentioned, answer using that connector context and name it in the response.'
            ];
            skillCatalog.forEach(function (skill) {
                if (mentions.indexOf(skill.name) > -1) {
                    parts.push('Skill ' + skill.name + ': ' + skill.instructions);
                }
            });
            if (mentions.length) {
                parts.push('Selected in this prompt: ' + mentions.join(', ') + '.');
            }
            return parts.join('\n');
        },
        onPromptRequest: async function (args) {
            const assistView = this.$refs.aiAssistView.ej2Instances;
            this.abortController = new AbortController();
            const result = await getOpenAIModelAssistview({ prompt: args.prompt, systemPrompt: this.buildSystemPrompt(args) }, this.abortController);
            assistView.addPromptResponse(result && result.response ? result.response : result, true);
            assistView.promptSuggestions = [
                '@World clock what time is it in London?',
                '/Diagrammer show how a connector is used',
                '@DeepWiki which transports does modelcontextprotocol/typescript-sdk support?'
            ];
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
    .connector-aiassistview {
        height: 620px;
        width: 70vw;
        margin: 0 auto;
    }
    .connector-aiassistview .banner-content .e-assistview-icon:before {
        font-size: 35px;
    }
    @media only screen and (max-width: 750px) {
        .connector-aiassistview {
            width: 100%;
        }
    }
</style>
