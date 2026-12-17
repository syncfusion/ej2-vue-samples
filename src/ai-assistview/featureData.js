export const modelPickerSuggestions = [
    'Which model is best for a short everyday question?',
    'When should I use a reasoning model?',
    'How do I pick a model with a larger context window?'
];

export const modelPickerModels = [
    { id: 'gpt-4o-mini', name: 'GPT-4o mini', description: 'Fast, low-cost model for everyday questions.', contextWindow: 128000 },
    { id: 'gpt-4o', name: 'GPT-4o', description: 'Stronger model for longer, detailed answers.', contextWindow: 128000 },
    { id: 'o3-mini', name: 'o3-mini', description: 'Reasoning model for step-by-step analysis.', contextWindow: 200000, reasoning: true },
    { id: 'gemini-2.5-flash', name: 'Gemini 2.5 Flash', description: 'Fast model with a large context window.', contextWindow: 1000000 }
];

export const agentModeSuggestions = [
    'Ask what the difference is between Ask and Agent mode.',
    'Plan the steps to draft a release note.',
    'Write a short welcome message for a new user.'
];

export const customAgents = [
    {
        id: 'researcher',
        name: 'Researcher',
        description: 'Gathers sources and summarizes findings before recommending a next step.',
        iconCss: 'e-icons e-search',
        instructions: 'Research the question and cite the points you rely on.'
    },
    {
        id: 'writer',
        name: 'Writer',
        description: 'Drafts clear, structured content from the prompt.',
        iconCss: 'e-icons e-edit',
        instructions: 'Write a clear draft the user can publish or edit.'
    }
];

export const contextWindowSuggestions = [
    'How much context does a long conversation use?',
    'What happens when the context window fills up?',
    'How can I keep a conversation inside the context window?'
];

export const conversationHistorySuggestions = [
    'How do I reopen an earlier conversation?',
    'Does starting a new chat keep the previous one?',
    'Where can I find yesterday\'s conversation?'
];

export const voiceModeSuggestions = [
    'How do I start a voice conversation?',
    'Can I interrupt the spoken answer?',
    'How do I switch back to typing?'
];

export const citationSuggestions = [
    {
        prompt: 'How do promises work in JavaScript?',
        response: 'A promise is a value that may not be ready yet. It starts pending, then becomes fulfilled or rejected [1]. then runs on success and catch runs on failure [2]. await pauses an async function until the promise settles [1].',
        sources: [
            { title: 'Using promises', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Using_promises', domain: 'developer.mozilla.org', snippet: 'A promise is pending until it is fulfilled or rejected.' },
            { title: 'Promise.prototype.then()', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/then', domain: 'developer.mozilla.org', snippet: 'then and catch handle fulfillment and rejection.' }
        ]
    },
    {
        prompt: 'What changed in WCAG 2.2?',
        response: 'WCAG 2.2 adds success criteria without removing the 2.1 requirements. Keyboard focus must be easier to see [1]. An action that needs dragging also needs a single-pointer alternative [2]. Logging in must not depend only on a cognitive test [1].',
        sources: [
            { title: "What's New in WCAG 2.2", url: 'https://www.w3.org/WAI/standards-guidelines/wcag/new-in-22/', domain: 'w3.org', snippet: 'WCAG 2.2 adds nine success criteria to WCAG 2.1.' },
            { title: 'WCAG 2.2 Recommendation', url: 'https://www.w3.org/TR/WCAG22/', domain: 'w3.org', snippet: 'The recommendation lists the new 2.2 success criteria.' }
        ]
    },
    {
        prompt: 'What is the Model Context Protocol?',
        response: 'The Model Context Protocol is a standard way for an assistant to reach tools and data. The assistant connects to a server that exposes tools or resources [1]. Both sides use the same request and response shape [2]. The application decides which servers the assistant may use [1].',
        sources: [
            { title: 'Model Context Protocol', url: 'https://modelcontextprotocol.io/introduction', domain: 'modelcontextprotocol.io', snippet: 'MCP connects assistants to tools and data through servers.' },
            { title: 'MCP specification', url: 'https://modelcontextprotocol.io/specification/2025-06-18', domain: 'modelcontextprotocol.io', snippet: 'The specification defines the messages between client and server.' }
        ]
    }
];
