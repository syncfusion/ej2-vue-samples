<template>
  <div>
    <div class="control-section">
      <div class="content-wrapper">
        <ejs-gantt ref="gantt" id="CustomAggregateColumn" :dataSource="data" :height="'640px'" :aggregates="aggregates" :taskFields="taskFields" :allowPdfExport="true" :toolbar="toolbar" :toolbarClick="toolbarClick" :allowFiltering="true" :allowSorting="true" :columns="columns" :treeColumnIndex="1" :splitterSettings="splitterSettings" :labelSettings="labelSettings" :projectStartDate="projectStartDate" :projectEndDate="projectEndDate"></ejs-gantt>
      </div>
    </div>

    <div id="action-description">
      <p>This example demonstrates how to use a custom aggregate column in the Gantt Chart to calculate Budget Utilization (%) based on the planned budget and actual cost of project tasks.</p>
    </div>

    <div id="description">
      <p>The Aggregate Column feature enables users to display summarized values directly within the Gantt hierarchy. In this example, a custom aggregate is used to calculate <code>Budget Utilization (%)</code> by evaluating the relationship between the <code>Actual Cost</code> and <code>Planned Budget</code> of child tasks within each project phase.</p>
    <p>The custom aggregate logic is defined using the <code>customAggregate</code> property within the <code>aggregates</code> configuration. This allows domain-specific calculations beyond the built-in aggregate types such as Sum, Average, Minimum, and Maximum.</p>
    <p>The <code>showChildSummary</code> property is enabled to display aggregate results for both parent and child summary rows. As project data changes, the custom aggregate values are automatically recalculated, providing an up-to-date view of budget performance throughout the project hierarchy.</p>
    <p style="font-weight: 500">Injecting Module:</p>
      <p>Gantt component features are segregated into individual feature-wise modules. To use aggregate, toolbar, PDF export, sorting and filtering features, inject the <code>Aggregate</code>, <code>Toolbar</code>, <code>PdfExport</code>, <code>Sort</code> and <code>Filter</code> modules using the <code>provide</code> section.</p>
      <p>More information on the Essential<sup>®</sup> Vue Gantt Chart can be found in the <a target="_blank" href="https://ej2.syncfusion.com/vue/documentation/gantt/getting-started">Gantt Chart documentation</a>.</p>
    <p>Looking for the full Vue Gantt Chart component overview, features, pricing, and documentation? Visit the <a target="_blank" href="https://www.syncfusion.com/vue-components/vue-gantt-chart">Vue Gantt Chart</a> page.</p>
    </div>
  </div>
</template>
<script>
import { GanttComponent, Aggregate, Toolbar, PdfExport, Sort, Filter } from "@syncfusion/ej2-vue-gantt";
import { customAggregateData } from "./data-source";

function budgetUtilizationAggregate(data) {
  const records = data.result || data;
  let plannedBudget = 0;
  let actualCost = 0;
  for (let i = 0; i < records.length; i++) {
    if (records[i].isSummaryRow) {
      continue;
    }
    plannedBudget += records[i].PlannedBudget || 0;
    actualCost += records[i].ActualCost || 0;
  }
  return plannedBudget > 0 ? ((actualCost / plannedBudget) * 100).toFixed(1) : '0.0';
}

export default {
  components: {
    "ejs-gantt": GanttComponent
  },
  data: function () {
    return {
      data: customAggregateData,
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
      aggregates: [
        {
          showChildSummary: true,
          columns: [
            {
              field: 'PlannedBudget',
              columnName: 'PlannedBudget',
              type: 'Sum',
              format: 'C0',
              footerTemplate: 'Planned: $${Sum}'
            },
            {
              field: 'ActualCost',
              columnName: 'ActualCost',
              type: 'Sum',
              format: 'C0',
              footerTemplate: 'Actual: $${Sum}'
            }
          ]
        },
        {
          showChildSummary: true,
          columns: [
            {
              field: 'ActualCost',
              columnName: 'ActualCost',
              type: 'Custom',
              customAggregate: budgetUtilizationAggregate,
              footerTemplate: 'Utilization: ${Custom}%'
            }
          ]
        }
      ],
      columns: [
        { field: 'TaskID', width: 80 },
        { field: 'TaskName', headerText: 'Name', width: 240 },
        { field: 'PlannedBudget', headerText: 'Planned Budget', format: 'C0', width: 170 },
        { field: 'ActualCost', headerText: 'Actual Cost', format: 'C0', width: 170 },
        { field: 'StartDate' },
        { field: 'Duration' },
        { field: 'Progress' },
        { field: 'Predecessor' }
      ],
      splitterSettings: {
        columnIndex: 4
      }
    };
  },
  provide: {
    gantt: [Aggregate, Toolbar, PdfExport, Sort, Filter]
  },
  methods: {
    toolbarClick: function (args) {
      if (args.item.id === "CustomAggregateColumn_pdfexport") {
        this.$refs.gantt.ej2Instances.pdfExport();
      }
    }
  }
};
</script>
