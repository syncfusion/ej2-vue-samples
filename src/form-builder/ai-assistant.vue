<template>
    <div class="col-lg-12 control-section">
        <div id="form-control control-wrapper">
            <ejs-form-builder
                id="form-builder-control"
                ref="formBuilder"
                :aiAssistantSettings="aiAssistantSettings"
                locale="en-US"
                :schema="schema"
                :aiAssistantPromptRequest="onPromptRequest">
            </ejs-form-builder>
        </div>
    </div>
    <section id="action-description" aria-label="Description of Form Builder AI Assistant sample">
        <p>
           This sample demonstrates the AI assistance capabilities in the Form Builder. Using natural language prompts in the AI AssistView control, you can generate new forms based on your requirements.
        </p>
    </section>
    <section id="description" aria-label="Description of Form Builder AI Assistant sample">
        <p>
            The AI Assistant enables you to create or update forms using natural language prompts. It can also populate an existing form with data that conforms to the form schema and display the generated output in the form preview. To enable AI assistance in the Form Builder, follow these steps:
        </p>
        <ul>
            <li>Inject the <code>AIAssistance</code> module into the FormBuilder class.</li>
            <li>Configure AI assistance with the <code>aiAssistantSettings</code> property on the Form Builder component.</li>
        </ul>
    </section>
</template>

<script lang="ts">
import { provide, ref } from 'vue';
import {
  AIAssistance,
  FormBuilderComponent,
  type AIAssistantPromptRequestArgs,
  type AIAssistantSettingsModel,
  type Schema,
} from '@syncfusion/ej2-vue-form-builder';

export default {
    name: 'FormBuilderAIAssistant',
    components: {
        'ejs-form-builder': FormBuilderComponent
    },
    setup() {
        provide('formbuilder', [AIAssistance]);

        const formBuilder = ref<FormBuilderComponent | null>(null);

        const defaultSuggestions: string[] = [
            'Create an Employee Registration form',
            'Create an Event Registration form for a technical conference'
        ];

        const schema: Schema = {
            version: '0.1.0',
            properties: {},
            layout: [],
            settings: {
                name: 'Untitled Form',
                width: '100%'
            }
        };

        const aiAssistantSettings: AIAssistantSettingsModel = {
            enable: true,
            placeholder: 'Ask AI to create or update your form',
            promptSuggestions: defaultSuggestions,
        };

        const promptResponses: Record<string, { schema: Schema; response: string }> = {
            'Create an Employee Registration form': {
                schema: {
                    version: '0.1.0',
                    properties: {
                        firstName: { id: 't1', name: 'firstName', type: 'string', label: 'First Name', textboxType: 'text', required: true, widget: 'textbox', size: 'Bigger' },
                        lastName: { id: 't2', name: 'lastName', type: 'string', label: 'Last Name', textboxType: 'text', required: true, widget: 'textbox', size: 'Bigger' },
                        email: { id: 't3', name: 'email', type: 'string', label: 'Email Address', textboxType: 'email', required: true, widget: 'textbox', size: 'Bigger' },
                        phoneNumber: { id: 't4', name: 'phoneNumber', type: 'string', label: 'Phone Number', textboxType: 'tel', required: false, widget: 'textbox', size: 'Bigger' },
                        department: { id: 't5', name: 'department', type: 'string', label: 'Department', textboxType: 'text', required: true, widget: 'textbox', size: 'Bigger' },
                        submit: { id: 'submit_button', name: 'submit', type: 'button', label: 'Submit', buttonType: 'submit', widget: 'button', style: 'primary', size: 'Bigger' }
                    },
                    layout: [
                        { type: 'field', propertyId: 'firstName' },
                        { type: 'field', propertyId: 'lastName' },
                        { type: 'field', propertyId: 'email' },
                        { type: 'field', propertyId: 'phoneNumber' },
                        { type: 'field', propertyId: 'department' },
                        { type: 'field', propertyId: 'submit' }
                    ],
                    settings: { name: 'Employee Registration' }
                },
                response: 'Employee registration schema applied: required first name, last name, email, and department fields, plus an optional phone number.'
            },
            'Create an Event Registration form for a technical conference': {
                schema: {
                    version: '0.1.0',
                    properties: {
                        fullName: { id: 't1', name: 'fullName', type: 'string', label: 'Full Name', textboxType: 'text', required: true, widget: 'textbox', size: 'Bigger' },
                        email: { id: 't2', name: 'email', type: 'string', label: 'Email Address', textboxType: 'email', required: true, widget: 'textbox', size: 'Bigger' },
                        organization: { id: 't3', name: 'organization', type: 'string', label: 'Organization', textboxType: 'text', required: true, widget: 'textbox', size: 'Bigger' },
                        jobTitle: { id: 't4', name: 'jobTitle', type: 'string', label: 'Job Title', textboxType: 'text', required: false, widget: 'textbox', size: 'Bigger' },
                        submit: { id: 'submit_button', name: 'submit', type: 'button', label: 'Submit', buttonType: 'submit', widget: 'button', style: 'primary', size: 'Bigger' }
                    },
                    layout: [
                        { type: 'field', propertyId: 'fullName' },
                        { type: 'field', propertyId: 'email' },
                        { type: 'field', propertyId: 'organization' },
                        { type: 'field', propertyId: 'jobTitle' },
                        { type: 'field', propertyId: 'submit' }
                    ],
                    settings: { name: 'Technical Conference Registration' }
                },
                response: 'Technical conference registration schema applied: required full name, email, and organization fields, plus an optional job title.'
            }
        };
        const defaultResponse =
            'For real-time prompt processing, connect the AI AssistView control to your preferred AI service, ' +
            'such as OpenAI or Azure Cognitive Services. Ensure you obtain the necessary API credentials ' +
            'to authenticate and enable seamless integration.';

        function onPromptRequest(args: AIAssistantPromptRequestArgs): void {
            const builder = formBuilder.value;
            if (!builder) {
                console.error('The Form Builder instance is not available.');
                return;
            }

            if (!args.prompt) {
                builder.addAIPromptResponse(defaultResponse);
                return;
            }

            const promptResponse = promptResponses[args.prompt];
            if (!promptResponse) {
                builder.addAIPromptResponse(defaultResponse);
                return;
            }

            builder.setSchema(promptResponse.schema);
            builder.addAIPromptResponse(promptResponse.response);
        }

    return {
        formBuilder,
        schema,
        aiAssistantSettings,
        onPromptRequest
    };
    }
};
</script>
