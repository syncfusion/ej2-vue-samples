<template>
  <div>
    <div class="control-section">
      <div class="content-wrapper">
        <ejs-gantt ref="gantt" id="AggregateColumn" :dataSource="data" :height="'640px'" :aggregates="aggregates" :taskFields="taskFields" :allowPdfExport="true" :toolbar="toolbar" :toolbarClick="toolbarClick" :allowFiltering="true" :allowSorting="true" :columns="columns" :treeColumnIndex="1" :splitterSettings="splitterSettings" :labelSettings="labelSettings" :projectStartDate="projectStartDate" :projectEndDate="projectEndDate"></ejs-gantt>
      </div>
    </div>

    <div id="action-description">
      <p>This sample demonstrates the Aggregate Column feature in the Gantt Chart. The Cost column is configured with a Max aggregate to display the highest cost values for parent tasks based on their child task records.</p>
    </div>

    <div id="description">
      <p>The Aggregate Column feature enables users to view summarized values directly within the Gantt hierarchy. In this example, the <code>Cost</code> column uses the <code>Max</code> aggregate type to identify the highest cost value among child tasks and display the result in summary task rows.</p>
    <p>The aggregate configuration is defined using the <code>aggregates</code> property. The <code>showChildSummary</code> option is enabled to display aggregate values for both parent and child summary records, providing better visibility into project costs across different hierarchy levels.</p>
    <p style="font-weight: 500">Injecting Module:</p>
      <p>Gantt component features are segregated into individual feature-wise modules. To use aggregate, toolbar, PDF export, sorting and filtering features, inject the <code>Aggregate</code>, <code>Toolbar</code>, <code>PdfExport</code>, <code>Sort</code> and <code>Filter</code> modules using the <code>provide</code> section.</p>
      <p>More information on the Essential<sup>®</sup> Vue Gantt Chart can be found in the <a target="_blank" href="https://ej2.syncfusion.com/vue/documentation/gantt/getting-started">Gantt Chart documentation</a>.</p>
    <p>Looking for the full Vue Gantt Chart component overview, features, pricing, and documentation? Visit the <a target="_blank" href="https://www.syncfusion.com/vue-components/vue-gantt-chart">Vue Gantt Chart</a> page.</p>
    </div>
  </div>
</template>
<script>
import { GanttComponent, Aggregate, Toolbar, PdfExport, Sort, Filter } from "@syncfusion/ej2-vue-gantt";
import { defaultAggregateData } from "./data-source";

export default {
  components: {
    "ejs-gantt": GanttComponent
  },
  data: function () {
    return {
      data: defaultAggregateData,
      taskFields: {
        id: 'TaskID',
        name: 'TaskName',
        parentID: 'ParentID',
        startDate: 'StartDate',
        duration: 'Duration',
        progress: 'Progress',
        dependency: 'Predecessor'
      },
      toolbar: ['Add', 'Edit', 'Update', 'Delete', 'Cancel', 'PdfExport'],
      labelSettings: {
        taskLabel: 'Progress',
        rightLabel: 'TaskName'
      },
      projectStartDate: new Date('12/30/2025'),
      projectEndDate: new Date('05/30/2026'),
      aggregates: [{
        showChildSummary: true,
        columns: [{
          type: 'Max',
          field: 'Cost',
          columnName: 'Cost',
          format: 'C0',
          footerTemplate: 'Maximum Cost: ${Max}'
        }]
      }],
      columns: [
        { field: 'TaskID', width: 80 },
        { field: 'TaskName', headerText: 'Name', width: 240 },
        { field: 'Cost', type: 'number', width: 170 },
        { field: 'StartDate' },
        { field: 'Duration' },
        { field: 'Progress' },
        { field: 'Predecessor' }
      ],
      splitterSettings: {
        columnIndex: 3
      }
    };
  },
  provide: {
    gantt: [Aggregate, Toolbar, PdfExport, Sort, Filter]
  },
  methods: {
    toolbarClick: function (args) {
      if (args.item.id === "AggregateColumn_pdfexport") {
        this.$refs.gantt.ej2Instances.pdfExport();
      }
    }
  }
};
</script>
