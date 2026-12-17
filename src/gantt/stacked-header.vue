<template>
  <div>
    <div class="control-section">
      <div class="content-wrapper">
        <ejs-gantt ref="gantt" id="StackedHeader" :dataSource="data" :renderBaseline="true" :taskFields="taskFields" :columns="columns" :treeColumnIndex="1" :splitterSettings="splitterSettings" :allowSelection="true" :allowResizing="true" :includeWeekend="true" :rowHeight="46" :taskbarHeight="24" :height="'550px'" :projectStartDate="projectStartDate" :projectEndDate="projectEndDate"></ejs-gantt>
      </div>
    </div>

    <div id="action-description">
      <p>This sample demonstrates how to organize Gantt Chart columns using stacked headers. Related columns are grouped under common parent headers to improve data presentation and readability.</p>
    </div>

    <div id="description">
      <p>This sample showcases the stacked header feature in the Gantt Chart. Stacked headers allow multiple related columns to be grouped under a common header, making large datasets easier to understand and navigate.</p>
    <p>In this example, task details, scheduling information, and baseline dates are organized into separate stacked header groups. This approach provides a clearer visual structure and helps users quickly identify related information within the Gantt Chart.</p>
    <p style="font-weight: 500">Injecting Module:</p>
      <p>Gantt component features are segregated into individual feature-wise modules. To use the selection feature, inject the <code>Selection</code> module using the <code>provide</code> section.</p>
      <p>More information on the Essential<sup>®</sup> Vue Gantt Chart can be found in this <a target="_blank" href="https://ej2.syncfusion.com/vue/documentation/gantt/columns">columns</a> documentation section.</p>
    <p>Looking for the full Vue Gantt Chart component overview, features, pricing, and documentation? Visit the <a target="_blank" href="https://www.syncfusion.com/vue-components/vue-gantt-chart">Vue Gantt Chart</a> page.</p>
    </div>
  </div>
</template>
<script>
import { GanttComponent, Selection } from "@syncfusion/ej2-vue-gantt";
import { stackedHeaderData } from "./data-source";

export default {
  components: {
    "ejs-gantt": GanttComponent
  },
  data: function () {
    return {
      data: stackedHeaderData,
      taskFields: {
        id: 'TaskID',
        name: 'TaskName',
        startDate: 'StartDate',
        endDate: 'EndDate',
        duration: 'Duration',
        progress: 'Progress',
        baselineStartDate: 'BaselineStartDate',
        baselineEndDate: 'BaselineEndDate',
        baselineDuration: 'BaselineDuration',
        child: 'subtasks'
      },
      columns: [
        {
          headerText: 'Task Information',
          width: 450,
          textAlign: 'Center',
          columns: [
            { field: 'TaskID', headerText: 'Task ID', width: 80 },
            { field: 'TaskName', headerText: 'Task Name', width: 250 }
          ]
        },
        {
          headerText: 'Schedule Date',
          width: 240,
          textAlign: 'Center',
          columns: [
            { field: 'StartDate', headerText: 'Start Date', width: 120 },
            { field: 'EndDate', headerText: 'End Date', width: 120 }
          ]
        },
        {
          headerText: 'Baseline',
          width: 300,
          textAlign: 'Center',
          columns: [
            { field: 'BaselineStartDate', headerText: 'Start Date', width: 150 },
            { field: 'BaselineEndDate', headerText: 'End Date', width: 150 }
          ]
        },
        { field: 'Progress', headerText: 'Progress', width: 110 }
      ],
      splitterSettings: { columnIndex: 4 },
      projectStartDate: new Date('01/04/2026'),
      projectEndDate: new Date('03/15/2026')
    };
  },
  provide: {
    gantt: [Selection]
  }
};
</script>
