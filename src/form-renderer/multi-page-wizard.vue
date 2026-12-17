<template>
    <div class="col-lg-12 control-section">
        <div id="form-control control-wrapper">
            <ejs-form-renderer
                id="form-renderer-control"
                :schema="formSchema">
            </ejs-form-renderer>
        </div>
    </div>
    <section id="action-description" aria-label="Description of Form Renderer multi-page wizard sample">
        <p>
            This sample demonstrates a multi-page form rendered using the Form Renderer component. Use the provided page navigation controls to progress through and complete the chronic care follow-up assessment.
        </p>
    </section>
    <section id="description" aria-label="Description of Form Renderer multi-page wizard sample">
        <p>
            The assessment is divided into three pages: <b>Pre-Visit Intake</b>, <b>Clinical Review</b>, and <b>Care Plan</b>. A <b>Matrix</b> form field is used to collect multiple-choice responses efficiently. The progress step bar at the top highlights the current step in the assessment, and a thank-you page is displayed automatically upon successful form submission.
        </p>
    </section>
</template>

<script lang="ts">
import { FormRendererComponent, type Schema } from '@syncfusion/ej2-vue-form-renderer';
import { pagingSchema } from './datasource';

export default {
    components: {
        'ejs-form-renderer': FormRendererComponent
    },
    data() {
        return {
            formSchema: pagingSchema
        };
    }
};
</script>