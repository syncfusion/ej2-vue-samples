<template>
    <div>
        <div class="control-section">
            <div class="content-wrapper">
                <div style="display: flex; margin-bottom: 10px;">
                    <label for="segmentTooltip" style="font-size: 15px; margin-right: 5px;">Show Segment Tooltip</label>
                    <ejs-switch id="segmentTooltip" :checked="true" :change="segmentTooltipChange"></ejs-switch>
                </div>
                <ejs-gantt ref='gantt' id="splittasks" :dataSource= "data" :taskFields= "taskFields" :allowSelection= "true" :tooltipSettings="tooltipSettings"
                    :enableContextMenu= "true" :editSettings= "editSettings" :labelSettings="labelSettings" :toolbar= "toolbar"
                    :height="height" :rowHeight="46" :taskbarHeight="25" :treeColumnIndex= "1" :highlightWeekends= "true"
                    :columns= "columns" :projectStartDate= "projectStartDate" :projectEndDate= "projectEndDate"
                    :splitterSettings= "splitterSettings">
                </ejs-gantt>
            </div>
        </div>

        <div id="action-description">
            <p>This sample demonstrates the split tasks support in the Gantt Chart. This support allows an interruption in
                the task due to circumstances such as the occurrence of an unplanned event or reprioritization of already planned events.
                When a task is interrupted due to unexpected situations, the pending work can be split into
                segments and resumed at a different date.</p>
        </div>

        <div id="description">
            <p>The split tasks can be called the segments of a task. A task can be split into any number of segments with a
                minimum of one time unit cell. Segments can be defined in the <a target="_blank"
                href="https://ej2.syncfusion.com/vue/documentation/api/gantt/taskFieldsModel/#segments">taskFields.segments</a> property.
                Segments can be created or merged by two ways: Using Edit Dialog and Context Menu.
            </p>
            <p>To improve segment tracking and visualization, tooltips can be displayed for individual task segments when hovering over a segment. Additionally, hovering over the split lines between segments displays the overall task information, including the task's start and end dates and progress. This behavior can be enabled using the <a target="_blank" href="https://ej2.syncfusion.com/vue/documentation/api/gantt/tooltipSettings/#showsegmenttooltip"><code>tooltipSettings.showSegmentTooltip</code></a> property.</p>
            <p>A task must have a duration of minimum two time unit cells in order to be split. Similarly,
                milestone tasks or parent tasks cannot be split into segments.</p>
            <p style="font-weight: 500">Injecting Module:</p>
            <p>
                Gantt component features are segregated into individual feature-wise modules. To use selection, edit, toolbar and
                context menu features, inject the <code>Selection</code>, <code>Edit</code>, <code>Toolbar</code> and
                <code>ContextMenu</code> modules using the <code>provide</code> section.
            </p>
            <p>More information on the Essential<sup>®</sup> Vue Gantt Chart can be found in this <a target="_blank"
                href="https://ej2.syncfusion.com/vue/documentation/gantt/managing-tasks/splitting-and-merging-tasks">
                split tasks</a> documentation section.</p>
            <p>Looking for the full Vue Gantt Chart component overview, features, pricing, and documentation? Visit the <a target="_blank" href="https://www.syncfusion.com/vue-components/vue-gantt-chart">Vue Gantt Chart</a> page.</p>
        </div>
    </div>
</template>
<script>
import { GanttComponent, Selection, Edit, Toolbar, ContextMenu } from "@syncfusion/ej2-vue-gantt";
import { SwitchComponent } from "@syncfusion/ej2-vue-buttons";
import { splitTasksData } from './data-source';

export default {
    components: {
        'ejs-gantt': GanttComponent,
        'ejs-switch': SwitchComponent
    },
    data: function() {
        return{
            data: splitTasksData,
            taskFields: {
                id: 'TaskID',
                name: 'TaskName',
                startDate: 'StartDate',
                endDate: 'EndDate',
                duration: 'Duration',
                progress: 'Progress',
                dependency: 'Predecessor',
                child: 'subtasks',
                segments: 'Segments'
            },
            columns: [
                { field: 'TaskID', headerText: 'ID', width: 80 },
                { field: 'TaskName', headerText: 'Name', width: 250 },
                { field: 'StartDate' },
                { field: 'EndDate' },
                { field: 'Duration' },
                { field: 'Progress' },
                { field: 'Predecessor' }
            ],
            toolbar: ['Add', 'Edit', 'Update', 'Delete', 'Cancel', 'ExpandAll', 'CollapseAll'],
            height: '650px',
            editSettings: {
                allowAdding: true,
                allowEditing: true,
                allowDeleting: true,
                allowTaskbarEditing: true,
                showDeleteConfirmDialog: true
            },
            labelSettings: {
               leftLabel: 'TaskName',
               taskLabel: '${Progress}%'
            },
            tooltipSettings: {
                showTooltip: true,
                showSegmentTooltip: true
            },
            projectStartDate: new Date('01/29/2025'),
            projectEndDate: new Date('04/20/2025'),
            splitterSettings: {
                columnIndex:2
            }
        };
    },
    provide: {
        gantt: [ Selection, Toolbar, Edit, ContextMenu]
    },
    methods: {
        segmentTooltipChange: function(args) {
            this.$refs.gantt.ej2Instances.tooltipSettings.showSegmentTooltip = args.checked;
        }
    }
}
</script>