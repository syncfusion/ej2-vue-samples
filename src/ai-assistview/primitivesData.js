// Sample data for the Prompt Library primitive sample.
export const USERS = {
    avery: { id: 'avery', name: 'Avery Stone' },
    ben: { id: 'ben', name: 'Ben Ortiz' },
    casey: { id: 'casey', name: 'Casey Lin' },
    dana: { id: 'dana', name: 'Dana Rao' }
};

export const SIGNED_IN = [
    { id: 'casey', label: 'Author (Casey Lin)', permissions: { create: true, edit: true, submit: true, review: false, publish: false, rollback: false, deprecate: false, 'delete': false, transferOwnership: false, configure: false } },
    { id: 'ben', label: 'Reviewer (Ben Ortiz)', permissions: { create: false, edit: false, submit: false, review: true, publish: false, rollback: false, deprecate: false, 'delete': false, transferOwnership: false, configure: false } },
    { id: 'avery', label: 'Owner (Avery Stone)', permissions: { create: true, edit: true, submit: true, review: true, publish: true, rollback: true, deprecate: true, 'delete': true, transferOwnership: true, configure: true } }
];

export const MODELS = [
    { id: 'contoso-small-1', name: 'Contoso Small 1' }, { id: 'contoso-large-2', name: 'Contoso Large 2' }, { id: 'contoso-large-3', name: 'Contoso Large 3' }
];

function ago(minutes) {
    return Date.now() - minutes * 60000;
}

function make(id, name, description, status, tags, owner, texts, extra) {
    const versions = texts.map(function (text, i) {
        return {
            version: String(i + 1), text: text, author: USERS.casey, createdAt: ago((texts.length - i) * 600), note: i === 0 ? 'First draft' : 'Edit ' + (i + 1),
            status: i === texts.length - 1 ? status : 'Published',
            variables: [{ name: 'customer', label: 'Customer name', required: true, description: 'Who we are writing to' },
                { name: 'tone', label: 'Tone', type: 'Select', options: ['Neutral', 'Warm', 'Formal'], defaultValue: 'Neutral' }]
        };
    });
    const base = {
        id: id, name: name, description: description, tags: tags, owner: owner, coOwners: [], status: status, latestVersion: String(texts.length), versions: versions,
        environments: [
            { environment: 'Development', version: String(texts.length), modelId: 'contoso-large-3', temperature: 0.5, maxTokens: 800, variableDefaults: { tone: 'Warm' } },
            { environment: 'Staging', version: String(Math.max(1, texts.length - 1)), modelId: 'contoso-large-3', temperature: 0.5, maxTokens: 800 },
            { environment: 'Production', version: '1', modelId: 'contoso-large-2', temperature: 0.3, maxTokens: 800, settings: { apiKey: 'sk-demo-123', region: 'eu-west' } }
        ],
        deployments: [{ environment: 'Production', action: 'Publish', version: '1', fromVersion: '', by: USERS.avery, at: ago(1800), reason: '' }],
        reviews: [], submittedBy: null, submittedAt: null, updatedAt: ago(30)
    };
    Object.keys(extra || {}).forEach(function (key) {
        base[key] = extra[key];
    });
    return base;
}

export function createData() {
    const v = function (a) {
        return ['Hello {{customer}}, ' + a, 'Hello {{customer}} ({{tone}}): ' + a + ' We will follow up shortly.', 'Dear {{customer}}, in a {{tone}} tone: ' + a + ' We will follow up within one business day.'];
    };
    return [
        make('p1', 'Summarize a support ticket', 'Condense a long ticket into three bullet points.', 'InReview', ['support'], USERS.avery, v('here is a summary of your ticket.'),
            { submittedBy: USERS.avery, submittedAt: ago(20) }),
        make('p2', 'Refund policy reply', 'Explain the refund window and how to start a refund.', 'InReview', ['support', 'finance'], USERS.avery, v('our refund window is 30 days.'),
            { submittedBy: USERS.casey, submittedAt: ago(45) }),
        make('p3', 'Escalation note', 'Hand a case to the next support tier.', 'Rejected', ['support'], USERS.casey, v('this case needs a specialist.'),
            { reviews: [{ version: '3', reviewer: USERS.ben, decision: 'Reject', comment: 'Add the case number.', at: ago(120) }] }),
        make('p4', 'Meeting recap', 'Turn meeting notes into decisions and actions.', 'Approved', ['sales'], USERS.avery, v('here is the recap.'),
            { reviews: [{ version: '3', reviewer: USERS.ben, decision: 'Approve', comment: 'Wording approved.', at: ago(90) }] }),
        make('p5', 'Welcome email', 'The first email a new customer receives.', 'Published', ['sales', 'marketing'], USERS.avery, v('welcome aboard.'), { coOwners: [USERS.dana] }),
        make('p6', 'Churn save offer', 'Offer a discount to a customer who wants to cancel.', 'Rejected', ['sales'], USERS.casey, v('we would like to keep you.'),
            { reviews: [{ version: '3', reviewer: USERS.ben, decision: 'Reject', comment: 'Discount is not allowed.', at: ago(200) }] }),
        make('p7', 'Support greeting', 'The standard greeting for support replies.', 'Published', ['support'], USERS.avery, v('thanks for contacting us.')),
        make('p8', 'Tone rewriter', 'Rewrite a draft in a warmer tone.', 'Approved', ['marketing'], USERS.dana, v('here is the rewrite.'),
            { reviews: [{ version: '3', reviewer: USERS.ben, decision: 'Approve', comment: 'Tone approved.', at: ago(60) }] })
    ];
}
