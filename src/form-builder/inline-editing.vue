<template>
    <div class="col-lg-12 control-section">
        <div id="form-control control-wrapper">
            <ejs-form-builder
                id="form-builder-control"
                mode="Developer"
                :enableInlineEditing="true"
                :schema="schema">
            </ejs-form-builder>
        </div>
    </div>
    <section id="action-description" aria-label="Description of Form Builder inline editing sample">
        <p>
            This sample demonstrates the inline editing capabilities of the Form Builder component. Using this feature, form labels and multiple-choice options can be edited directly within the Form Builder, providing a seamless and efficient form design experience.
        </p>
    </section>
    <section id="description" aria-label="Description of Form Builder inline editing sample">
        <p>
            To enable inline editing in the Form Builder, follow these steps:
        </p>
        <ul>
            <li>Inject the <code>InlineEditing</code> module into the FormBuilder class.</li>
            <li>Set the <code>mode</code> property of <code>FormBuilder</code> to <b>Developer</b>.</li>
            <li>Set the <code>enableInlineEditing</code> property of <code>FormBuilder</code> to <b>true</b>.</li>
        </ul>
        <p>
            Once enabled, form field labels can be edited directly within the design canvas without navigating to the properties panel. For multiple-choice fields, such as dropdowns, checkbox groups, and radio buttons, options can be added, modified, or removed inline, making form design faster and more intuitive.
        </p>
    </section>
</template>

<script lang="ts">
import { InlineEditing, FormBuilderComponent } from '@syncfusion/ej2-vue-form-builder';

export default {
    components: {
        'ejs-form-builder': FormBuilderComponent
    },
    provide: {
        formbuilder: [InlineEditing]
    },
    data() {
        return {
            schema: {
                "properties": {
                },
                "layout": [
                ],
                "settings": {
                    "name": "Untitled Form",
                    "width": "100%"
                }
            }
        };
    }
};
</script>