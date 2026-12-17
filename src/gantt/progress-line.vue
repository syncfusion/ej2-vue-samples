<template>
  <div>
    <div class="control-section">
      <div class="content-wrapper">
        <ejs-gantt ref="gantt" id="ProgressLine" :dataSource="data" :height="'650px'" :rowHeight="46" :taskbarHeight="25" :taskFields="taskFields" :editSettings="editSettings" :progressLine="progressLine" :labelSettings="labelSettings" :columns="columns" :treeColumnIndex="1" :splitterSettings="splitterSettings" :allowSelection="true" :projectStartDate="projectStartDate" :projectEndDate="projectEndDate"></ejs-gantt>
      </div>
    </div>

    <div id="action-description">
      <p>This sample demonstrates the progress line feature to visualize project progress against the scheduled timeline using a progress line in a Gantt Chart.</p>
    </div>

    <div id="description">
      <p>The Progress Line feature provides a graphical representation of project execution status by displaying a continuous line based on task progress across the Gantt chart. It helps project managers compare planned schedules with actual progress and quickly identify tasks that are completed, delayed, or in progress. The feature supports visual tracking of project status, enabling better monitoring and decision-making throughout the project lifecycle.</p>
    <p>In this sample, the progressLine property is used to configure the progress line visualization. The <code>progressLine.statusDate</code> property defines the reference date from which the progress line is rendered, helping evaluate project status at a specific point in time.</p>
    <p>The appearance of the progress line can be customized using the <code>progressLine.lineColor</code> and <code>progressLine.lineWidth</code> properties, which control the color and thickness of the line respectively.</p>
    <p style="font-weight: 500">Injecting Module:</p>
      <p>Gantt component features are segregated into individual feature-wise modules. To use progress line, editing and selection features, inject the <code>ProgressLine</code>, <code>Edit</code> and <code>Selection</code> modules using the <code>provide</code> section.</p>
      <p>More information on the Essential<sup>®</sup> Vue Gantt Chart can be found in the <a target="_blank" href="https://ej2.syncfusion.com/vue/documentation/gantt/getting-started">Gantt Chart documentation</a>.</p>
    <p>Looking for the full Vue Gantt Chart component overview, features, pricing, and documentation? Visit the <a target="_blank" href="https://www.syncfusion.com/vue-components/vue-gantt-chart">Vue Gantt Chart</a> page.</p>
    </div>
  </div>
</template>
<script>
import { GanttComponent, ProgressLine, Edit, Selection } from "@syncfusion/ej2-vue-gantt";
import { progressLineData } from "./data-source";

export default {
  components: {
    "ejs-gantt": GanttComponent
  },
  data: function () {
    return {
      data: progressLineData,
      taskFields: {
        id: 'TaskID',
        name: 'TaskName',
        parentID: 'ParentID',
        startDate: 'StartDate',
        duration: 'Duration',
        progress: 'Progress',
        milestone: 'Milestone',
        dependency: 'Predecessor'
      },
      editSettings: {
        allowAdding: true,
        allowEditing: true,
        allowDeleting: true,
        allowTaskbarEditing: true,
        showDeleteConfirmDialog: true
      },
      progressLine: {
        statusDate: new Date('06/16/2026')
      },
      labelSettings: {
        taskLabel: '${Progress}%'
      },
      columns: [
        { field: 'TaskID', width: 80 },
        { field: 'TaskName', headerText: 'Name', width: 260 },
        { field: 'StartDate' },
        { field: 'Duration' },
        { field: 'Predecessor' },
        { field: 'Progress' }
      ],
      splitterSettings: {
        columnIndex: 2
      },
      projectStartDate: new Date('05/31/2026'),
      projectEndDate: new Date('08/01/2026')
    };
  },
  provide: {
    gantt: [ProgressLine, Edit, Selection]
  }
};
</script>
