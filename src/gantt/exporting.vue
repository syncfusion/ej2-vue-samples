<template>
  <div>
    <div class="control-section">
      <div class="content-wrapper">
        <ejs-gantt ref="gantt" id="GanttExport" :dataSource="data" :dateFormat="dateFormat" :taskFields="taskFields"
          :toolbar="toolbar" :allowSelection="true" :allowExcelExport="true" :allowIcsExport="true" :gridLines="gridLines" :height="height"
          :rowHeight="46" :taskbarHeight="25" :treeColumnIndex="1" :toolbarClick="toolbarClick"
          :resourceFields="resourceFields" :resources="resources" :highlightWeekends="true"
          :timelineSettings="timelineSettings" :labelSettings="labelSettings" :projectStartDate="projectStartDate"
          :projectEndDate="projectEndDate" :columns="columns" :allowPdfExport="true" :holidays="holidays"
          :eventMarkers="eventMarkers" :splitterSettings="splitterSettings">
        </ejs-gantt>
      </div>
    </div>

    <div id="action-description">
      <p>
        This sample demonstrates client-side exporting of the Gantt, which allows you to export Gantt data to Excel, PDF, CSV, and ICS formats.
        Using the Gantt toolbar buttons, you can export Gantt data to the desired format.
      </p>
    </div>

    <div id="description">
      <p>
        Gantt supports client-side exporting, which allows you to export its data to the Excel, PDF, CSV, and ICS formats. Excel and CSV export can be enabled using the <code>allowExcelExport</code> property, PDF export using <code>allowPdfExport</code>, and ICS export using <code>allowIcsExport</code>.
      </p>
      <p>
        In this demo, we have defined actions in the <a target="_blank"
        href="https://ej2.syncfusion.com/vue/documentation/api/gantt/#toolbarclick">toolbarClick</a>
        event to export the Gantt data using the <a target="_blank"
        href="https://ej2.syncfusion.com/vue/documentation/api/gantt/#excelexport">excelExport</a>,
        <a target="_blank" href="https://ej2.syncfusion.com/vue/documentation/api/gantt/#pdfexport">pdfExport</a>,
        <a target="_blank" href="https://ej2.syncfusion.com/vue/documentation/api/gantt/#csvexport">csvExport</a> and
        <a target="_blank" href="https://ej2.syncfusion.com/vue/documentation/api/gantt/#icsexport">icsExport</a> methods.
      </p>
      <p style="font-weight: 500">Injecting Module:</p>
      <p>
        Gantt component features are segregated into individual feature-wise modules. To use excel export, pdf export, toolbar,
        selection and markers features, inject the <code>ExcelExport</code>, <code>PdfExport</code>, <code>IcsExport</code>, <code>Toolbar</code>,
        <code>Selection</code> and <code>DayMarkers</code> modules into the <code>provide</code> section.
      </p>
      <p>More information on the Essential<sup>®</sup> Vue Gantt Chart can be found in this <a target="_blank"
          href="https://ej2.syncfusion.com/vue/documentation/gantt/excel-export/excel-export">PDF export</a> documentation section.</p>
      <p>Looking for the full Vue Gantt Chart component overview, features, pricing, and documentation? Visit the <a target="_blank" href="https://www.syncfusion.com/vue-components/vue-gantt-chart">Vue Gantt Chart</a> page.</p>
    </div>
  </div>
</template>
<script>
import { GanttComponent, Selection, Toolbar, ExcelExport, PdfExport, DayMarkers, IcsExport } from "@syncfusion/ej2-vue-gantt";
import { editingData, editingResources } from "./data-source";

export default {
  components: {
    "ejs-gantt": GanttComponent,
  },
  data: function () {
    return {
      data: editingData,
      dateFormat: "MMM dd, y",
      taskFields: {
        id: "TaskID",
        name: "TaskName",
        startDate: "StartDate",
        endDate: "EndDate",
        duration: "Duration",
        progress: "Progress",
        dependency: "Predecessor",
        parentID: 'ParentId',
        resourceInfo: "resources"
      },
      toolbar: ["ExcelExport", "CsvExport", "PdfExport", "IcsExport"],
      gridLines: "Both",
      height: "650px",
      resourceFields: {
        id: "resourceId",
        name: "resourceName"
      },
      resources: editingResources,
      timelineSettings: {
        topTier: {
          unit: "Week",
          format: "MMM dd, y"
        },
        bottomTier: {
          unit: "Day"
        },
      },
      labelSettings: {
        leftLabel: "TaskName"
      },
      projectStartDate: new Date('03/26/2025'),
      projectEndDate: new Date('09/01/2025'),
      columns: [
        { field: "TaskID" },
        { field: "TaskName", width: "250" }
      ],
      splitterSettings: {
        columnIndex: 2
      }
    };
  },
  provide: {
    gantt: [Selection, Toolbar, ExcelExport, PdfExport, DayMarkers, IcsExport]
  },
  methods: {
    toolbarClick: function (args) {
      if (args.item.id === "GanttExport_excelexport") {
        this.$refs.gantt.ej2Instances.excelExport();
      } else if (args.item.id === "GanttExport_csvexport") {
        this.$refs.gantt.ej2Instances.csvExport();
      } else if (args.item.id === "GanttExport_pdfexport") {
        this.$refs.gantt.ej2Instances.pdfExport();
      } else if (args.item.id === "GanttExport_icsexport") {
        this.$refs.gantt.ej2Instances.icsExport();
      }
    }
  },
};
</script>

<style scoped>
.fluent2 #gantt-export1 ::v-deep,
.fluent2-dark #gantt-export1 ::v-deep {
  margin: 6px 5px 0px 0px;
}
</style>