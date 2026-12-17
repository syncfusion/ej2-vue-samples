<template>
    <div>
        <div class="control-section">
            <ejs-richtexteditor-ui
                id="editor"
                :value="value"
                valueFormat="html"
                :extensions="extensions"
                :toolbarSettings="toolbarSettings"
                :aiAssistSettings="aiAssistSettings">
            </ejs-richtexteditor-ui>
        </div>

        <div id="action-description">
            <p>
                This sample shows how to add an AI Assistant to the Rich Text Editor UI. Chat with AI, run AI commands on the
                document or on selected text, and insert or replace content with the response.
            </p>
        </div>
        <div id="description">
            <p>
                The editor is created with <code>basicExtension</code>. Add <code>aiAssistExtension</code> to the
                <code>extensions</code> collection and include <code>AIQuickActions</code> and <code>AIAssist</code> in the toolbar items.
            </p>
            <ul>
                <li><strong>AI Chat:</strong> <code>AIAssist</code> opens the sidebar with streamed responses, model and history support (<code>enableHistory</code>).</li>
                <li><strong>AI Commands:</strong> <code>AIQuickActions</code> shows the actions in <code>aiAssistSettings.quickActions</code>.</li>
                <li><strong>AI Query:</strong> <code>executeAIPrompt(prompt, 'None')</code> sends a question without editor content.</li>
                <li><strong>Context:</strong> use <code>'Document'</code>, <code>'Selection'</code> or <code>'Auto'</code>.</li>
                <li><strong>Insert and Replace:</strong> use the buttons under a response. <code>beforeAIContentInsert</code> can change or cancel the content.</li>
                <li><strong>Events:</strong> <code>beforeAIPromptSend</code> and <code>aiResponseError</code> report prompts and failures.</li>
            </ul>
            <p>
                Responses stream from your own AI backend through a provider derived from <code>CallbackTransport</code>.
                The sample has no API key, provider or model hardcoded. Keep keys on your server.
            </p>
        </div>
    </div>
</template>

<script>
import { RichTextEditorUIComponent, basicExtension, aiAssistExtension, markdownExtension, linkExtension, imageExtension, tableExtension } from '@syncfusion/ej2-vue-richtexteditor-ui';
import { getUserID, AI_SERVICE_URL } from '../common/ai-service';

function createBackendProvider() {
    let activeAbortController = null;
    return {
        start: (request, handlers) => {
            const controller = new AbortController();
            if (activeAbortController) {
                activeAbortController.abort();
            }
            activeAbortController = controller;
            let eventId = 0;
            const emitEvent = (event, data) => {
                handlers.onEvent({ id: ++eventId, event, data });
            };
            const processRequest = async () => {
                try {
                    const userID = await getUserID();
                    const turns = Array.isArray(request.history) ? request.history.slice() : [];
                    let message = '';
                    if (turns.length && turns[turns.length - 1].role === 'user') {
                        message = String(turns[turns.length - 1].content || '');
                    } else if (request.userMessage && Array.isArray(request.userMessage.segments)) {
                        message = request.userMessage.segments
                            .map((s) => s.type === 'text' ? (s.text || '') : '').join('').trim();
                    }
                    const response = await fetch(AI_SERVICE_URL + '/api/stream', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json',
                            'Authorization': userID
                        },
                        body: JSON.stringify({ message }),
                        signal: controller.signal
                    });
                    if (!response.ok) {
                        const errorText = await response.text();
                        throw new Error(errorText || `HTTP Error ${response.status}`);
                    }
                    if (!response.body) {
                        throw new Error('AI response stream is unavailable.');
                    }
                    const reader = response.body.pipeThrough(new TextDecoderStream()).getReader();
                    try {
                        while (true) {
                            const result = await reader.read();
                            if (result.done) {
                                break;
                            }
                            if (result.value) {
                                emitEvent('text.delta', { text: result.value });
                            }
                        }
                    } finally {
                        reader.releaseLock();
                    }
                    emitEvent('run.finished', { status: 'complete', canContinue: false });
                } catch (error) {
                    if (error.name !== 'AbortError') {
                        handlers.onError({ code: 'ai_request_error', message: error.message, retryable: true });
                    }
                } finally {
                    handlers.onClose();
                    if (activeAbortController === controller) {
                        activeAbortController = null;
                    }
                }
            };
            void processRequest();
            return { abort: () => controller.abort() };
        },
        cancel: () => {
            if (activeAbortController) {
                activeAbortController.abort();
                activeAbortController = null;
            }
        }
    };
}

export default {
    name: 'AIAssistant',

    components: {
        'ejs-richtexteditor-ui': RichTextEditorUIComponent
    },

    data() {
        return {
            extensions: [basicExtension, aiAssistExtension, markdownExtension, linkExtension, imageExtension, tableExtension],
            value: '<h3>AI Assistant in the Modern Rich Text Editor</h3><p>The Modern Rich Text Editor AI Assistant helps users create, improve, and manage content directly within the editor. Users can chat with AI, run commands on selected text or the document, ask questions, and insert or replace content with AI responses.</p><h4>Key Features</h4><ul><li><strong>Chat with AI:</strong> Ask questions and get writing assistance.</li><li><strong>AI Commands:</strong> Rewrite, summarize, expand, or proofread content.</li><li><strong>AI Query:</strong> Ask questions about the document or selected text.</li><li><strong>Insert or Replace:</strong> Add AI responses to the document or replace existing content.</li></ul><h4>Getting Started</h4><p>Select text or place the cursor in the document, choose an AI command or open the AI Assistant, enter a prompt, and review the response. You can then insert the response or use it to replace existing content.</p><blockquote><p>AI supports the writing process while users remain in control of the final content.</p></blockquote>',
            toolbarSettings: {
                items: ['AIQuickActions', 'AIAssist', '|', 'Undo', 'Redo', '|', 'Bold', 'Italic', 'Underline', '|', 'Formats', 'Alignment', '|', 'BulletFormatList', 'NumberFormatList', '|', 'Link', 'Image', 'Table']
            },
            aiAssistSettings: {
                provider: createBackendProvider(),
                enableHistory: true,
                promptPlaceholder: 'Ask AI anything...',
                promptSuggestions: [
                'Improve this content',
                'Summarize this document',
                'Fix grammar and spelling'
                ],
                skills: [
                    { id: 'proofread', name: 'Proofread', description: 'Fix spelling and grammar', sample: 'Proofread the selection' },
                    { id: 'outline', name: 'Outline', description: 'Turn notes into an outline', sample: 'Outline this document' }
                ],
                connectors: [
                    { id: 'web', name: 'Web search', description: 'Search the public web', tools: [{ id: 'search' }] },
                    {
                        id: 'gdrive', name: 'Google Drive', serverUrl: 'https://mcp.example.com/drive', status: 'connected',
                        tools: [{ id: 'search_files' }, { id: 'read_file' }, { id: 'list_folders' }]
                    }
                ],
                allowCustomConnectors: true
            }
        };
    }
};
</script>
