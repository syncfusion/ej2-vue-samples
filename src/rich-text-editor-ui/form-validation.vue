<template>
    <div>
        <div class="control-section">
            <div class="sample-container">
                <div class="default-section">
                    <div class="e-rte-ui-form-validation-wrapper">
                        <h4 class="form-title">Feedback Form</h4>
                        <p class="form-subtitle">
                            This sample demonstrates how the Rich Text Editor UI participates in
                            HTML form submission and integrates with Syncfusion
                            <code>FormValidator</code> via its <code>enableFormSupport</code> property.
                        </p>

                        <form
                            id="feedbackForm"
                            ref="feedbackForm"
                            class="e-rte-ui-feedback-form"
                            novalidate
                            @submit.prevent="onSubmit">

                            <div class="form-group">
                                <label for="name" class="form-label">Name</label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    class="e-input form-control"
                                    placeholder="Enter your name" />
                            </div>

                            <div class="form-group">
                                <label for="email" class="form-label">Email</label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    class="e-input form-control"
                                    placeholder="Enter your email" />
                            </div>

                            <div class="form-group">
                                <label for="subject" class="form-label">Subject</label>
                                <input
                                    type="text"
                                    id="subject"
                                    name="subject"
                                    class="e-input form-control"
                                    placeholder="Briefly describe the topic" />
                            </div>

                            <div class="form-group">
                                <label for="editor" class="form-label">Description</label>
                                <ejs-richtexteditor-ui
                                    id="editor"
                                    ref="editor"
                                    :extensions="extensions"
                                    :toolbarSettings="toolbarSettings"
                                    :enableFormSupport="true"
                                    valueFormat="html"
                                    :height="200"
                                    :counterSettings="counterSettings"
                                    :saveInterval="1"
                                    placeholder="Describe your issue or feedback in detail...">
                                </ejs-richtexteditor-ui>
                            </div>

                            <div class="form-actions">
                                <button
                                    type="submit"
                                    id="submitBtn"
                                    class="e-btn e-primary">
                                    Submit
                                </button>
                                <button
                                    type="reset"
                                    id="resetBtn"
                                    class="e-btn">
                                    Reset
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>

        <div id="action-description">
            <p>
                This sample demonstrates how the Rich Text Editor UI integrates with HTML
                forms using its <code>enableFormSupport</code> property and Syncfusion's
                <code>FormValidator</code>. The editor's HTML content is included in form
                submission, and validation rules (required, min/max length, email) are
                enforced on both standard inputs and the editor. A character and word
                counter keeps track of the content length while typing.
            </p>
        </div>

        <div id="description">
            <p>
                The Rich Text Editor UI participates in form-based workflows by enabling the
                <code>enableFormSupport</code> property. Once enabled, the editor's HTML content
                is included when the parent <code>&lt;form&gt;</code> is submitted or serialized
                via the <code>FormData</code> API.
            </p>

            <p>
                The <code>counterSettings</code> property displays a character and word counter
                within the editor, which helps users keep the description within the length
                limits that the form validation enforces.
            </p>

            <p>
                This sample combines the Rich Text Editor UI with Syncfusion's
                <code>FormValidator</code> to demonstrate the following:
            </p>

            <ul>
                <li>
                    <code>enableFormSupport</code> - Enables the editor's form support so it is
                    serialized by the parent form. Without this, the editor would be skipped
                    during native form submission.
                </li>
                <li>
                    <code>FormValidator rules</code> - Defines required, email, and length
                    rules for the standard inputs, and a required rule with minimum and
                    maximum length for the editor.
                </li>
                <li>
                    <code>counterSettings</code> - Displays a live character and word counter
                    inside the editor. The character limit of 100 matches the maximum length
                    enforced by the <code>maxLength</code> rule, so the counter and the
                    validation report the same boundary.
                </li>
                <li>
                    <code>Submit</code> - The submit handler validates the form and then
                    submits it, so the editor's value is part of the submitted payload.
                </li>
                <li>
                    <code>Reset</code> - The reset button clears the form fields, the editor
                    content, and any validation error messages.
                </li>
            </ul>
        </div>
    </div>
</template>

<script>
import {
    RichTextEditorUIComponent,
    basicExtension,
    counterExtension,
    alignmentExtension,
    backgroundColorExtension,
    fontColorExtension,
    imageExtension,
    subscriptExtension,
    superscriptExtension,
    tableExtension,
    sourceCodeExtension,
    checklistExtension
} from '@syncfusion/ej2-vue-richtexteditor-ui';
import { FormValidator } from '@syncfusion/ej2-inputs';

export default {
    name: 'FormValidation',

    components: {
        'ejs-richtexteditor-ui': RichTextEditorUIComponent
    },

    data() {
        return {
            extensions: [basicExtension, counterExtension, alignmentExtension, backgroundColorExtension, fontColorExtension, imageExtension, subscriptExtension, superscriptExtension, tableExtension, sourceCodeExtension, checklistExtension],

            toolbarSettings: {
                items: [
                    'Undo', 'Redo', '|',
                    'Bold', 'Italic', 'Underline', 'Strikethrough', 'Subscript', 'Superscript', '|',
                    'FontColor', 'BackgroundColor', '|',
                    'Formats', 'Alignment', '|',
                    'Link', 'Image', 'Table', '|',
                    'NumberedList', 'BulletList', 'Checklist', '|',
                    'Quote', 'SourceCode'
                ]
            },

            counterSettings: {
                characters: {
                    limit: 100
                },
                words: {
                    limit: 50
                }
            }
        };
    },

    mounted() {
        const formElement = this.$refs.feedbackForm;

        // FormValidator rules for the form. The RTE participates because form support
        // is enabled via `enableFormSupport`, so FormValidator can locate it via the form.
        const formOptions = {
            rules: {
                name: { required: [true, 'Please enter your name'] },
                email: {
                    required: [true, 'Please enter your email'],
                    email: [true, 'Please enter a valid email address']
                },
                subject: { required: [true, 'Please enter your subject'] },
                editor: {
                    required: [true, 'Please enter a description'],
                    minLength: [() => this.$refs.editor.ej2Instances.ui.counter.getCharacterCount() >= 10, 'Description must be at least 10 characters'],
                    maxLength: [() => this.$refs.editor.ej2Instances.ui.counter.getCharacterCount() <= 100, 'Description cannot exceed 100 characters']
                }
            }
        };

        this.formValidator = new FormValidator(formElement, formOptions);
    },

    beforeUnmount() {
        if (this.formValidator) {
            this.formValidator.destroy();
            this.formValidator = null;
        }
    },

    methods: {
        onSubmit() {
            if (this.formValidator && this.formValidator.validate()) {
                window.alert('Feedback submitted successfully!');
                this.$refs.feedbackForm.submit();
            }
        }
    }
};
</script>

<style>
.e-rte-ui-form-validation-wrapper {
    max-width: 720px;
    margin: 0 auto;
    padding: 24px;
    border: 1px solid var(--color-sf-border, rgb(var(--color-sf-outline-variant, 196, 199, 197)));
    border-radius: 8px;
    background: var(--color-sf-content-bg-color, rgb(var(--color-sf-surface, 255, 255, 255)));
}

.e-rte-ui-form-validation-wrapper .form-title {
    margin: 0 0 6px 0;
    font-size: 18px;
    font-weight: 700;
    color: var(--color-sf-content-text-color, rgb(var(--color-sf-on-surface, 28, 27, 31)));
}

.e-rte-ui-form-validation-wrapper .form-subtitle {
    margin: 0 0 20px 0;
    font-size: 13px;
    line-height: 1.5;
    color: var(--color-sf-content-text-color-alt2, rgb(var(--color-sf-on-surface-variant, 73, 69, 78)));
}

.e-rte-ui-feedback-form .form-group {
    margin-bottom: 18px;
}

.e-rte-ui-feedback-form .form-label {
    display: block;
    margin-bottom: 6px;
    font-size: 13px;
    font-weight: 600;
    color: var(--color-sf-content-text-color, rgb(var(--color-sf-on-surface, 28, 27, 31)));
}

.e-rte-ui-feedback-form .form-actions {
    display: flex;
    gap: 8px;
    margin-top: 8px;
}
</style>
