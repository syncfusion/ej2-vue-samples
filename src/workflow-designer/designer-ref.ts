import { WorkflowDesigner } from '@syncfusion/ej2-workflow-designer';

/** Returns the Workflow Designer control instance behind a Vue wrapper template reference. */
export function getDesigner(wrapper: unknown): WorkflowDesigner {
    return (wrapper as { ej2Instances: WorkflowDesigner }).ej2Instances;
}
