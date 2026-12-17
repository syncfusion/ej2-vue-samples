<template>
  <div>
    <div class="control-section">
      <div class="content-wrapper">
        <ejs-gantt ref="gantt" id="RollupTask" :dataSource="data" :height="'650px'" :rowHeight="50" :taskbarHeight="25" :showRollups="true" :taskFields="taskFields" :columns="columns" :treeColumnIndex="1" :splitterSettings="splitterSettings" :labelSettings="labelSettings" :projectStartDate="projectStartDate" :projectEndDate="projectEndDate"></ejs-gantt>
      </div>
    </div>

    <div id="action-description">
      <p>This sample demonstrates the Rollup Tasks feature in Gantt Chart, which displays child tasks and milestones on their parent task, whether the parent is expanded or collapsed. By providing a summarized view of underlying activities directly on the parent taskbar, users can efficiently review project schedules, track key milestones, and analyze task timelines without expanding the task hierarchy.</p>
    </div>

    <div id="description">
      <p>The Rollup Tasks feature provides a consolidated view of project schedules by displaying selected child tasks and milestones directly on their parent tasks. This enables users to quickly review important project activities and milestone timelines while reducing the need to expand and navigate through multiple hierarchy levels.</p>
    <p>In this sample, rollup rendering is enabled by setting the <code>showRollups</code> property to <code>true</code>. The <code>isRollup</code> task field is mapped to identify the child tasks and milestones that should be rendered on their respective parent tasks. The sample also demonstrates rollup rendering for both expanded and collapsed parent tasks, enabling users to visualize key child task schedules and milestone information while preserving the project hierarchy.</p>
<p>More information on the Essential<sup>®</sup> Vue Gantt Chart can be found in the <a target="_blank" href="https://ej2.syncfusion.com/vue/documentation/gantt/getting-started">Gantt Chart documentation</a>.</p>
    <p>Looking for the full Vue Gantt Chart component overview, features, pricing, and documentation? Visit the <a target="_blank" href="https://www.syncfusion.com/vue-components/vue-gantt-chart">Vue Gantt Chart</a> page.</p>
    </div>
  </div>
</template>
<script>
import { GanttComponent } from "@syncfusion/ej2-vue-gantt";
import { rollupTaskData } from "./data-source";

export default {
  components: {
    "ejs-gantt": GanttComponent
  },
  data: function () {
    return {
      data: rollupTaskData,
      taskFields: {
        id: 'TaskID',
        name: 'TaskName',
        parentID: 'ParentID',
        startDate: 'StartDate',
        duration: 'Duration',
        dependency: 'Predecessor',
        progress: 'Progress',
        milestone: 'Milestone',
        isRollup: 'isRollup',
        expandState: 'isExpanded'
      },
      columns: [
        { field: 'TaskID', width: 80 },
        { field: 'TaskName', headerText: 'Name', width: 250 },
        { field: 'isRollup', headerText: 'Rollup', width: 80 },
        { field: 'StartDate' },
        { field: 'Duration' }
      ],
      splitterSettings: {
        columnIndex: 3
      },
      labelSettings: {
        taskLabel: '${Progress}%',
        rightLabel: 'TaskName'
      },
      projectStartDate: new Date('03/01/2026'),
      projectEndDate: new Date('03/31/2026')
    };
  },
  provide: {
    gantt: []
  }
};
</script>
