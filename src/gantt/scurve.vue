<template>
  <div>
    <div class="control-section">
      <div class="content-wrapper">
        <ejs-gantt ref="gantt" id="SCurve" :dataSource="data" :height="'650px'" :rowHeight="46" :taskbarHeight="25" :taskFields="taskFields" :sCurveSettings="sCurveSettings" :columns="columns" :treeColumnIndex="1" :splitterSettings="splitterSettings" :projectStartDate="projectStartDate" :projectEndDate="projectEndDate"></ejs-gantt>
      </div>
    </div>

    <div id="action-description">
      <p>This sample demonstrates the S-Curve feature in the Gantt Chart, visualizing cumulative duration and cumulative progress throughout an office fit-out project.</p>
    </div>

    <div id="description">
      <p>The S-Curve feature in the Gantt Chart visualizes project performance by plotting cumulative values over time. It helps track project trends by comparing cumulative duration and cumulative completion progress across the project timeline.</p>
    <p>The <code>sCurveSettings.dataSet</code> property is configured with datasets that use the <code>field</code> property to visualize S-Curve metrics. The <code>Progress</code> field represents cumulative project completion, while the <code>Duration</code> field represents cumulative task duration. The <code>color</code> property is used to customize the appearance of each dataset in the S-Curve chart.</p>
    <p style="font-weight: 500">Injecting Module:</p>
      <p>Gantt component features are segregated into individual feature-wise modules. To use the S-curve feature, inject the <code>SCurve</code> module using the <code>provide</code> section.</p>
      <p>More information on the Essential<sup>®</sup> Vue Gantt Chart can be found in the <a target="_blank" href="https://ej2.syncfusion.com/vue/documentation/gantt/getting-started">Gantt Chart documentation</a>.</p>
    <p>Looking for the full Vue Gantt Chart component overview, features, pricing, and documentation? Visit the <a target="_blank" href="https://www.syncfusion.com/vue-components/vue-gantt-chart">Vue Gantt Chart</a> page.</p>
    </div>
  </div>
</template>
<script>
import { GanttComponent, SCurve } from "@syncfusion/ej2-vue-gantt";
import { sCurveData } from "./data-source";

export default {
  components: {
    "ejs-gantt": GanttComponent
  },
  data: function () {
    return {
      data: sCurveData,
      taskFields: {
        id: 'TaskID',
        name: 'TaskName',
        startDate: 'StartDate',
        duration: 'Duration',
        progress: 'Progress',
        dependency: 'Predecessor',
        child: 'subtasks'
      },
      sCurveSettings: {
        visible: true,
        dataSet: [
          { field: 'Progress' },
          { field: 'Duration' }
        ]
      },
      columns: [
        { field: 'TaskID', width: 80 },
        { field: 'TaskName', headerText: 'Name', width: 250 },
        { field: 'StartDate' },
        { field: 'Duration' },
        { field: 'Predecessor' },
        { field: 'Progress' }
      ],
      splitterSettings: {
        columnIndex: 2
      },
      projectStartDate: new Date('10/04/2026'),
      projectEndDate: new Date('01/09/2027')
    };
  },
  provide: {
    gantt: [SCurve]
  }
};
</script>
