<template>
  <div>
    <div class="control-section">
      <div class="content-wrapper">
        <ejs-gantt ref="gantt" id="InactiveTask" :dataSource="data" :height="'650px'" :rowHeight="46" :taskbarHeight="25" :taskFields="taskFields" :editSettings="editSettings" :columns="columns" :treeColumnIndex="1" :splitterSettings="splitterSettings" :labelSettings="labelSettings" :projectStartDate="projectStartDate" :projectEndDate="projectEndDate"></ejs-gantt>
      </div>
    </div>

    <div id="action-description">
      <p>This sample demonstrates the Inactive Task feature in the Gantt Chart, showing how tasks can be retained in the project hierarchy while being excluded from scheduling calculations and project execution.</p>
    </div>

    <div id="description">
      <p>The Inactive Task feature enables tasks to remain in the project plan without participating in scheduling operations. To mark a task as inactive, map the <code>taskFields.inactiveState</code> property. Inactive tasks are visually distinguished from active tasks, making it easy to identify work items that are temporarily excluded from project execution while remaining visible in the project hierarchy.</p>
    <p style="font-weight: 500">Injecting Module:</p>
      <p>Gantt component features are segregated into individual feature-wise modules. To use inactive task and editing features, inject the <code>InactiveTask</code> and <code>Edit</code> modules using the <code>provide</code> section.</p>
      <p>More information on the Essential<sup>®</sup> Vue Gantt Chart can be found in the <a target="_blank" href="https://ej2.syncfusion.com/vue/documentation/gantt/getting-started">Gantt Chart documentation</a>.</p>
    <p>Looking for the full Vue Gantt Chart component overview, features, pricing, and documentation? Visit the <a target="_blank" href="https://www.syncfusion.com/vue-components/vue-gantt-chart">Vue Gantt Chart</a> page.</p>
    </div>
  </div>
</template>
<script>
import { GanttComponent, InactiveTask, Edit } from "@syncfusion/ej2-vue-gantt";
import { inActiveTaskData } from "./data-source";

export default {
  components: {
    "ejs-gantt": GanttComponent
  },
  data: function () {
    return {
      data: inActiveTaskData,
      taskFields: {
        id: 'TaskID',
        name: 'TaskName',
        parentID: 'ParentId',
        startDate: 'StartDate',
        endDate: 'EndDate',
        duration: 'Duration',
        progress: 'Progress',
        dependency: 'Predecessor',
        inactiveState: 'inActive'
      },
      editSettings: {
        allowEditing: true,
        allowAdding: true
      },
      columns: [
        { field: 'TaskID', visible: false, width: 80 },
        { field: 'TaskName', headerText: 'Name', width: 250 },
        { field: 'inActive', headerText: 'Inactive Tasks', width: 110 },
        { field: 'StartDate' },
        { field: 'EndDate' },
        { field: 'Duration' },
        { field: 'Predecessor' },
        { field: 'Progress' }
      ],
      splitterSettings: {
        columnIndex: 2
      },
      labelSettings: {
        rightLabel: 'TaskName'
      },
      projectStartDate: new Date('03/30/2025'),
      projectEndDate: new Date('05/04/2025')
    };
  },
  provide: {
    gantt: [InactiveTask, Edit]
  }
};
</script>
