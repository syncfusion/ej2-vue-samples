<template>
  <div>
    <div class="control-section">
      <div class="content-wrapper">
        <div class="multiple-baseline-toolbar" aria-label="Baseline controls">
          <ejs-dropdownbutton id="setBaselineButton" content="Set Baseline" :items="baselineItems" :select="setBaselineSelect"></ejs-dropdownbutton>
          <label>Show Baseline</label>
          <ejs-multiselect id="showBaselineButton" :dataSource="baselineOptions" :fields="{ text: 'text', value: 'value' }"
            :value="baselineValue" mode="CheckBox" :showDropDownIcon="true" :showClearButton="false"
            placeholder="Show Baseline" width="185px" :change="showBaselineChange"></ejs-multiselect>
          <label>Render Baselines</label>
          <ejs-switch id="renderBaselineSwitch" :checked="true" :change="renderBaselineChange"></ejs-switch>
        </div>
        <ejs-gantt ref="gantt" id="MultipleBaseline" :dataSource="data" :renderBaseline="true" :taskFields="taskFields" :columns="columns" :treeColumnIndex="1" :splitterSettings="splitterSettings" :allowSelection="true" :allowResizing="true" :includeWeekend="true" :rowHeight="46" :taskbarHeight="24" :height="'550px'" :projectStartDate="projectStartDate" :projectEndDate="projectEndDate"></ejs-gantt>
      </div>
    </div>

    <div id="action-description">
      <p>This sample demonstrates how to compare three planned baselines with the current task schedule in a product launch project.</p>
    </div>

    <div id="description">
      <p>The Gantt Chart supports multiple baselines, enabling comparison of different planned schedules with the current task timeline. In this sample, Baseline 1, Baseline 2, and Baseline 3 are mapped using the <code>baselineStartDate1</code>, <code>baselineStartDate2</code>, and <code>baselineStartDate3</code> task fields, along with their corresponding baseline end-date fields. This helps track schedule changes and evaluate project progress against multiple planned timelines.</p>
    <p>The <code>Set Baseline</code> method captures the current task schedule and stores it as Baseline 1, Baseline 2, or Baseline 3 for schedule comparison and tracking purposes. The <code>Show Baseline</code> method allows you to display or hide individual baseline timelines in the Gantt Chart. The <code><a target="_blank" href="https://ej2.syncfusion.com/vue/documentation/api/gantt/#renderbaseline">renderBaseline</a></code> property enables or disables the rendering of all baselines in the Gantt Chart.</p>
    <p>Multiple baselines are useful for analyzing schedule deviations, comparing project revisions, and measuring actual progress against different planning stages throughout the project lifecycle.</p>
    <p style="font-weight: 500">Injecting Module:</p>
      <p>Gantt component features are segregated into individual feature-wise modules. To use the selection feature and checkbox mode of the multiselect, inject the <code>Selection</code> module in Gantt and the <code>CheckBoxSelection</code> module in MultiSelect using the <code>provide</code> section.</p>
      <p>More information on the Essential<sup>®</sup> Vue Gantt Chart can be found in this <a target="_blank" href="https://ej2.syncfusion.com/vue/documentation/gantt/baseline">baseline</a> documentation section.</p>
    <p>Looking for the full Vue Gantt Chart component overview, features, pricing, and documentation? Visit the <a target="_blank" href="https://www.syncfusion.com/vue-components/vue-gantt-chart">Vue Gantt Chart</a> page.</p>
    </div>
  </div>
</template>
<script>
import { GanttComponent, Selection } from "@syncfusion/ej2-vue-gantt";
import { multipleBaselineData } from "./data-source";
import { DropDownButtonComponent } from "@syncfusion/ej2-vue-splitbuttons";
import { SwitchComponent } from "@syncfusion/ej2-vue-buttons";
import { MultiSelectComponent, CheckBoxSelection } from "@syncfusion/ej2-vue-dropdowns";

export default {
  components: {
    "ejs-gantt": GanttComponent,
    "ejs-dropdownbutton": DropDownButtonComponent,
    "ejs-switch": SwitchComponent,
    "ejs-multiselect": MultiSelectComponent
  },
  data: function () {
    return {
      data: multipleBaselineData,
      baselineItems: [
        { text: 'Set baseline 1', id: 'set-baseline-1' },
        { text: 'Set baseline 2', id: 'set-baseline-2' },
        { text: 'Set baseline 3', id: 'set-baseline-3' }
      ],
      baselineOptions: [
        { text: 'Show baseline 1', value: '1' },
        { text: 'Show baseline 2', value: '2' },
        { text: 'Show baseline 3', value: '3' }
      ],
      baselineValue: ['1', '2', '3'],
      taskFields: {
        id: 'TaskID',
        name: 'TaskName',
        startDate: 'StartDate',
        duration: 'Duration',
        progress: 'Progress',
        baselineStartDate1: 'BaselineStartDate1',
        baselineEndDate1: 'BaselineEndDate1',
        baselineDuration1: 'BaselineDuration1',
        baselineStartDate2: 'BaselineStartDate2',
        baselineEndDate2: 'BaselineEndDate2',
        baselineDuration2: 'BaselineDuration2',
        baselineStartDate3: 'BaselineStartDate3',
        baselineEndDate3: 'BaselineEndDate3',
        baselineDuration3: 'BaselineDuration3',
        child: 'subtasks'
      },
      columns: [
        { field: 'TaskID', visible: false, width: 80 },
        { field: 'TaskName', headerText: 'Task Name', width: 250 },
        {
          headerText: 'Baseline 1', width: 400, textAlign: 'Center',
          columns: [
            { field: 'BaselineStartDate1', headerText: 'Baseline1 Start Date', width: 170 },
            { field: 'BaselineEndDate1', headerText: 'Baseline1 End Date', width: 170 }
          ]
        },
        {
          headerText: 'Baseline 2', width: 400, textAlign: 'Center',
          columns: [
            { field: 'BaselineStartDate2', headerText: 'Baseline2 Start Date', width: 180 },
            { field: 'BaselineEndDate2', headerText: 'Baseline2 End Date', width: 180 }
          ]
        },
        {
          headerText: 'Baseline 3', width: 400, textAlign: 'Center',
          columns: [
            { field: 'BaselineStartDate3', headerText: 'Baseline3 Start Date', width: 180 },
            { field: 'BaselineEndDate3', headerText: 'Baseline3 End Date', width: 180 }
          ]
        },
        { field: 'Progress', headerText: 'Progress', width: 110 }
      ],
      splitterSettings: { columnIndex: 3 },
      projectStartDate: new Date('2026-03-01'),
      projectEndDate: new Date('2026-04-15')
    };
  },
  provide: {
    gantt: [Selection],
    multiselect: [CheckBoxSelection]
  },
  methods: {
    setBaselineSelect: function (args) {
      this.$refs.gantt.ej2Instances.setBaseline(parseInt(args.item.id.replace('set-baseline-', ''), 10));
    },
    showBaselineChange: function (args) {
      const gantt = this.$refs.gantt.ej2Instances;
      const selected = args.value || [];
      for (const field of ['1', '2', '3']) {
        gantt.showBaseline('baseline' + field, selected.indexOf(field) !== -1);
      }
    },
    renderBaselineChange: function (args) {
      const gantt = this.$refs.gantt.ej2Instances;
      this.baselineValue = args.checked ? ['1', '2', '3'] : [];
      for (const field of ['1', '2', '3']) {
        gantt.showBaseline('baseline' + field, args.checked);
      }
    }
  }
};
</script>

<style scoped>
.multiple-baseline-toolbar {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 16px;
}

.multiple-baseline-toolbar label {
  margin-left: 4px;
}
</style>
