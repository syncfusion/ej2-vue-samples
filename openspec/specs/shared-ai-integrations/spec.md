# Shared AI Integrations

## Overview

Shared utilities in `src/common` expose several AI capabilities used by sample code:
requests to a hosted sample server, direct Azure OpenAI calls, Stability AI image edits,
and local embedding generation. The inspected files establish request construction and
response handling, but not which samples call each export or how the hosted server
processes requests.

## Goals

- Provide reusable adapters for AI-related sample experiences.
- Keep request-specific payloads and provider endpoints in shared utilities.
- Support hosted, direct-provider, and local-model execution patterns represented in
  the inspected code.

## Input Sources

- Chat requests provide message arrays.
- Rich-text-editor requests provide a subquery and prompt query.
- Kanban requests provide a prompt query.
- Image-edit requests provide image files, prompts, and an optional mask file.
- Embedding generation accepts text-like input for a locally configured model.
- Direct Azure request options carry model tuning parameters.

## Exclusions

- The hosted Azure sample server implementation and its retention policies are external.
- No secrets, production endpoints, or model weights are defined by these specifications.
- Consumer UI and prompt design are not verified in the inspected source scope.

## Components

- `ai-service.ts` sends chat, rich-text-editor, and Kanban requests to a hosted service.
- `openai.ts` exposes Azure chat and text completion helpers with placeholder settings.
- `openai-model.ts` provides a second Azure chat wrapper with fixed prompt framing.
- `stability-model.ts` wraps three Stability image-edit endpoints.
- `embedding-model.ts` loads a local Transformers feature-extraction pipeline.
- `cosine-similarity.ts` calculates a cosine score over numeric vectors.

## Workflow

```text
sample input
    |
    +--> hosted chat/RTE/Kanban API --> JSON response
    |
    +--> Azure OpenAI adapter --------> text response
    |
    +--> Stability image endpoint ----> image blob URL
    |
    +--> local embedding pipeline ----> vector --> similarity score
```

## Processing Logic

- Hosted-service calls derive a visitor identifier by drawing a fixed canvas image,
  serializing it, and hashing the serialization with SHA-256.
- The canvas is appended to the document body and removed on the successful hashing path.
- Chat posts `visitorId` and `messages` to `/api/chat`.
- Rich-text-editor requests post `visitorId`, `subQuery`, and `promptQuery` to `/api/rte`.
- Kanban posts `visitorId` and `promptQuery` to `/api/kanban`.
- Chat and Kanban response text has the first `END_INSERTION` marker removed.
- The hosted server response is parsed as JSON and expected to contain `response`.
- Azure chat options map message, sampling, token, penalty, and stop-sequence fields to
  the SDK request.
- The separate Azure chat wrapper frames system and user messages and uses a fixed
  `gpt-4` model name.
- Stability operations submit multipart requests for search-and-replace, background
  removal, or erase; successful image responses become object URLs.
- The embedding pipeline is initialized lazily once, uses local path `./models`, and
  disables remote model access.
- Embeddings use mean pooling and normalization; their output data is returned as an
  array.
- Cosine similarity returns zero when either vector magnitude is zero; vector shape and
  length are not explicitly validated.

## Validation Rules

- Hosted calls assume valid JSON response bodies and expected response fields.
- The server adapter does not validate message or prompt contents before sending.
- The direct Azure adapters contain placeholder endpoint, key, deployment, or API
  version strings that require caller configuration before successful use.
- Stability adapters contain a placeholder bearer credential.
- The local embedding model directory must be available to the browser build/runtime;
  its contents were not inspected.
- File type, image size, prompt length, and vector dimensions are not validated here.

## Output Structure

- Hosted chat and Kanban helpers return response text after marker cleanup.
- The rich-text helper returns the server's `response` value.
- Azure helpers return completion text/content or an explicit null/undefined fallback
  according to the particular wrapper.
- Stability wrappers return an object URL for the response blob.
- Embedding helpers return a numeric array; cosine similarity returns a number.

## Dependencies

- Browser `fetch`, Canvas, Web Crypto, DOM, `File`, and object URL APIs.
- The `openai` package and Azure OpenAI SDK.
- `form-data` for multipart image editing.
- `@xenova/transformers` for local feature extraction.
- External Azure-hosted sample service and Stability AI endpoints.

## Error Handling

- Canvas fingerprinting logs failures and returns null.
- Hosted adapter failures log or warn; token-limit errors reveal a banner, and local
  fetch failures produce a configuration warning.
- Hosted request helpers do not return a structured error value on failure.
- `openai.ts` catches errors and returns null or undefined depending on the operation.
- `openai-model.ts` and the embedding pipeline do not locally catch provider/model errors.
- Stability wrappers throw when the HTTP response is unsuccessful and include status
  text in the error.

## Success Criteria

- Each adapter sends the payload shape expected by its configured provider endpoint.
- Hosted responses are parsed and surfaced according to the endpoint-specific contract.
- Image edits return usable object URLs only after successful HTTP responses.
- Local embedding inference does not request remote models.
- Missing credentials, unavailable services, and model failures remain visible as
  warnings, errors, or documented undefined/null outcomes.
