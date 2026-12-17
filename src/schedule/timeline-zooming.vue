<template>
  <div class="schedule-vue-sample">
    <div class="col-lg-12 control-section">
      <div class="content-wrapper">
        <ejs-schedule
          ref="scheduleObj"
          id="Schedule"
          cssClass="timeline-zooming-schedule"
          width="100%"
          height="650px"
          :selectedDate="selectedDate"
          :workDays="workDays"
          :allowDragAndDrop="true"
          :allowResizing="true"
          :headerIndentTemplate="'headerIndentTemplate'"
          :resourceHeaderTemplate="'resourceHeaderTemplate'"
          :group="group"
          :eventSettings="eventSettings"
          :zoomLevels="zoomLevels"
          :zoomLevel="zoomLevel"
          :actionComplete="onActionComplete"
        >
          <e-resources>
            <e-resource
              field="OwnerId"
              title="Staff"
              name="Owners"
              :allowMultiple="false"
              :dataSource="resourceDataSource"
              textField="Text"
              idField="Id"
              colorField="Color"
            >
            </e-resource>
          </e-resources>

          <e-toolbaritems>
            <e-toolbaritem name="Previous" align="Left"> </e-toolbaritem>

            <e-toolbaritem name="Next" align="Left"> </e-toolbaritem>

            <e-toolbaritem name="DateRangeText" align="Left"> </e-toolbaritem>

            <e-toolbaritem name="Today" align="Right"> </e-toolbaritem>

            <e-toolbaritem
              name="Custom"
              type="Input"
              align="Right"
              cssClass="zoom-slider-item"
              :template="'zoomToolbarTemplate'"
            >
            </e-toolbaritem>
          </e-toolbaritems>

          <template v-slot:headerIndentTemplate>
            <div class="resource-header-text">Staff</div>
          </template>

          <template v-slot:resourceHeaderTemplate="{ data }">
            <div class="resource-template">
              <div class="resource-avatar">
                <img
                  v-if="data.resourceData.ImageSrc"
                  class="resource-image"
                  :src="
                    'src/schedule/images/' + data.resourceData.ImageSrc + '.png'
                  "
                  :alt="data.resourceData.Text"
                />

                <div
                  v-else
                  class="resource-initial"
                  :style="{
                    background: data.resourceData.Color,
                  }"
                >
                  {{ data.resourceData.Initial }}
                </div>
              </div>

              <div class="resource-details">
                <div class="resource-name">
                  {{ data.resourceData.Text }}
                </div>

                <div class="resource-designation">
                  {{ data.resourceData.Designation }}
                </div>
              </div>
            </div>
          </template>

          <template v-slot:zoomToolbarTemplate>
            <div class="zoom-toolbar-wrapper">
              <span class="zoom-level-label">
                Zoom {{ currentZoomIndex + 1 }} of
                {{ zoomLevels.length }}
              </span>

              <ejs-slider
                id="zoom-slider"
                :min="0"
                :max="zoomLevels.length - 1"
                :step="1"
                :value="currentZoomIndex"
                :showButtons="true"
                :changed="onSliderChange"
              >
              </ejs-slider>
            </div>
          </template>
        </ejs-schedule>
      </div>
    </div>

    <div id="action-description">
      <p>
        This demo showcases the Vue Scheduler with the built-in timeline zooming
        feature. Drag the Syncfusion Slider on the right side of the toolbar to switch between
        ten predefined zoom presets - from a year-long Timeline view down to a one-day view -
        and inspect the project allocation of each team member at the desired level of detail.
      </p>
    </div>

    <div id="description">
      <p>
        In this sample, the Scheduler is grouped by the <code>Owners</code> resource so the
        appointments of each team member are rendered in their own row. The Scheduler is
        configured with ten zoom presets through the <code>zoomLevels</code> property:
        <code>Timeline Year</code> - Vertical,
        <code>Timeline Month</code> (Compact, Medium, Wide),
        <code>Timeline Week</code> 60m (Compact, Medium, Wide), and
        <code>Timeline Day</code> 60m (Compact, Medium, Wide). A custom toolbar entry of
        type <code>Input</code> hosts a Syncfusion <code>Slider</code> that drives the active
        preset by updating the <code>zoomLevel</code> property. The
        <code>Zoom X of 10</code> label inside the toolbar stays in sync with the selected
        preset.
      </p>

      <p>
        The <code>resourceHeaderTemplate</code> renders a circular avatar for each resource
        - a real photo when one is available, otherwise a colored circle with the resource
        initial - along with the resource name and designation. The
        <code>headerIndentTemplate</code> shows the <code>Staff</code> label above the
        resource column. In the <code>Timeline Year</code> preset, the appointment subject is
        sized to <code>12px</code> and the appointment time text is hidden so the
        year-long view remains compact and readable.
      </p>

      <p>
        Looking for the full Vue Scheduler component overview, features, pricing, and
        documentation? Visit our
        <a href="https://www.syncfusion.com/scheduler-sdk/vue-scheduler" target="_blank" rel="noopener noreferrer">
          Vue Scheduler
        </a>
        page.
      </p>
    </div>
  </div>
</template>

<script>
import {
  ScheduleComponent,
  ResourcesDirective,
  ResourceDirective,
  ToolbarItemsDirective,
  ToolbarItemDirective,
  TimelineViews,
  TimelineMonth,
  TimelineYear,
  Resize,
  DragAndDrop,
} from '@syncfusion/ej2-vue-schedule';

import { SliderComponent } from '@syncfusion/ej2-vue-inputs';

export default {
  components: {
    'ejs-schedule': ScheduleComponent,
    'e-resources': ResourcesDirective,
    'e-resource': ResourceDirective,
    'e-toolbaritems': ToolbarItemsDirective,
    'e-toolbaritem': ToolbarItemDirective,
    'ejs-slider': SliderComponent,
  },

  data: function () {
    const currentYear = new Date().getFullYear();

    const getDate = function (month, day) {
      return new Date(currentYear, month, day);
    };

    const createEvent = function (
      id,
      subject,
      month,
      startDay,
      endDay,
      ownerId
    ) {
      return {
        Id: id,
        Subject: subject,
        StartTime: getDate(month, startDay),
        EndTime: getDate(month, endDay),
        OwnerId: ownerId,
      };
    };

    const zoomLevels = [
      {
        key: 'year-compact',
        option: 'TimelineYear',
        orientation: 'Vertical',
        displayName: 'Year (Compact)'
      },
      {
        key: 'month-compact',
        option: 'TimelineMonth',
        displayName: 'Month (Compact)',
        cellWidth: 50
      },
      {
        key: 'month-medium',
        option: 'TimelineMonth',
        displayName: 'Month (Medium)',
        cellWidth: 80
      },
      {
        key: 'month-wide',
        option: 'TimelineMonth',
        displayName: 'Month (Wide)',
        cellWidth: 120
      },
      {
        key: 'week-compact',
        option: 'TimelineWeek',
        displayName: 'Week 60m (Compact)',
        cellWidth: 50,
        timeScale: {
          enable: true,
          interval: 60,
        }
      },
      {
        key: 'week-medium',
        option: 'TimelineWeek',
        displayName: 'Week 60m (Medium)',
        cellWidth: 80,
        timeScale: {
          enable: true,
          interval: 60,
        }
      },
      {
        key: 'week-wide',
        option: 'TimelineWeek',
        displayName: 'Week 60m (Wide)',
        cellWidth: 120,
        timeScale: {
          enable: true,
          interval: 60,
        }
      },
      {
        key: 'day-compact',
        option: 'TimelineDay',
        displayName: 'Day 60m (Compact)',
        cellWidth: 50,
        timeScale: {
          enable: true,
          interval: 60,
        }
      },
      {
        key: 'day-medium',
        option: 'TimelineDay',
        displayName: 'Day 60m (Medium)',
        cellWidth: 80,
        timeScale: {
          enable: true,
          interval: 60,
        }
      },
      {
        key: 'day-wide',
        option: 'TimelineDay',
        displayName: 'Day 60m (Wide)',
        cellWidth: 120,
        timeScale: {
          enable: true,
          interval: 60,
        }
      },
    ];

    const eventData = [
      // January to May
      createEvent(1, 'Project Kickoff', 0, 5, 8, 1),
      createEvent(2, 'Requirements Gathering', 0, 15, 18, 2),
      createEvent(3, 'Database Design', 1, 10, 13, 3),
      createEvent(4, 'UI Design', 2, 8, 11, 1),
      createEvent(5, 'API Development', 3, 3, 6, 2),
      createEvent(6, 'Database Optimization', 4, 8, 11, 3),

      // June
      createEvent(7, 'Mid-Year Planning', 5, 2, 5, 5),
      createEvent(8, 'Performance Tuning', 5, 7, 10, 2),
      createEvent(9, 'Security Assessment', 5, 11, 14, 3),
      createEvent(10, 'Design System Review', 5, 15, 18, 1),
      createEvent(11, 'Release Development', 5, 15, 18, 2),
      createEvent(12, 'Database Security Audit', 5, 15, 18, 3),
      createEvent(13, 'Regression Test Cycle', 5, 15, 18, 4),
      createEvent(14, 'Release Coordination', 5, 15, 18, 5),
      createEvent(15, 'CI/CD Pipeline Review', 5, 15, 18, 6),
      createEvent(16, 'Accessibility Review', 5, 16, 18, 1),
      createEvent(17, 'Integration Testing', 5, 16, 19, 4),
      createEvent(18, 'Deployment Validation', 5, 17, 20, 6),
      createEvent(19, 'Mid-Year Release', 5, 22, 25, 5),

      // July
      createEvent(20, 'User Acceptance Testing', 6, 2, 5, 4),
      createEvent(21, 'Mobile Design Review', 6, 6, 9, 1),
      createEvent(22, 'Service Layer Refactoring', 6, 10, 13, 2),
      createEvent(23, 'Product Design Workshop', 6, 15, 18, 1),
      createEvent(24, 'Feature Development Sprint', 6, 15, 18, 2),
      createEvent(25, 'Database Migration', 6, 15, 18, 3),
      createEvent(26, 'Feature Validation', 6, 15, 18, 4),
      createEvent(27, 'Sprint Coordination', 6, 15, 18, 5),
      createEvent(28, 'Production Deployment', 6, 15, 18, 6),
      createEvent(29, 'UI Polish and Review', 6, 16, 19, 1),
      createEvent(30, 'Performance Verification', 6, 16, 19, 4),
      createEvent(31, 'Release Readiness Review', 6, 17, 20, 5),
      createEvent(32, 'Infrastructure Monitoring', 6, 17, 20, 6),
      createEvent(33, 'Deployment Preparation', 6, 22, 25, 6),

      // August to December
      createEvent(34, 'Documentation Sprint', 7, 3, 6, 1),
      createEvent(35, 'Production Monitoring', 8, 8, 11, 6),
      createEvent(36, 'Feature Enhancement', 9, 5, 8, 2),
      createEvent(37, 'Year-End Testing', 10, 4, 7, 4),
      createEvent(38, 'Year-End Release', 11, 15, 18, 5),
    ];

    return {
      selectedDate: new Date(currentYear, 5, 1),

      workDays: [0, 1, 2, 3, 4, 5],

      group: {
        byGroupID: false,
        resources: ['Owners'],
      },

      zoomLevels: zoomLevels,

      currentZoomIndex: 0,

      zoomLevel: zoomLevels[0].key,

      eventSettings: {
        dataSource: eventData,
      },

      resourceDataSource: [
        {
          Id: 1,
          Text: 'Alice',
          Designation: 'Designer',
          Initial: 'A',
          Color: '#ea7a57',
          ImageSrc: 'alice',
        },
        {
          Id: 2,
          Text: 'James',
          Designation: 'Developer',
          Initial: 'J',
          Color: '#7fa900',
          ImageSrc: 'James',
        },
        {
          Id: 3,
          Text: 'Grace',
          Designation: 'DB Administrator',
          Initial: 'G',
          Color: '#5978ee',
          ImageSrc: 'Grace',
        },
        {
          Id: 4,
          Text: 'David',
          Designation: 'Quality Analyst',
          Initial: 'D',
          Color: '#fec200',
          ImageSrc: 'David',
        },
        {
          Id: 5,
          Text: 'Emma',
          Designation: 'Project Manager',
          Initial: 'E',
          Color: '#df5286',
          ImageSrc: 'Emma',
        },
        {
          Id: 6,
          Text: 'Olivia',
          Designation: 'DevOps Engineer',
          Initial: 'O',
          Color: '#00bdae',
          ImageSrc: 'Olivia',
        },
      ],
    };
  },

  provide: {
    schedule: [TimelineViews, TimelineMonth, TimelineYear, Resize, DragAndDrop],
  },

  methods: {
    getZoomIndex: function (key) {
      return this.zoomLevels.findIndex(function (preset) {
        return preset.key === key;
      });
    },

    applyZoomLevel: function (index) {
      const preset = this.zoomLevels[index];

      if (!preset) {
        return;
      }

      this.currentZoomIndex = index;
      this.zoomLevel = preset.key;
    },

    onSliderChange: function (args) {
      const index = Number(args.value);

      if (Number.isNaN(index) || index < 0 || index >= this.zoomLevels.length) {
        return;
      }

      this.applyZoomLevel(index);
    },

    updateZoomIndex: function (zoomLevel) {
      const zoomIndex = this.getZoomIndex(zoomLevel);

      if (zoomIndex < 0) {
        return;
      }

      this.zoomLevel = zoomLevel;
      this.currentZoomIndex = zoomIndex;
    },

    onActionComplete: function (args) {
      if (args.requestType !== 'zoomChange' && args.requestType !== 'zoomTo') {
        return;
      }

      const scheduleComponent = this.$refs.scheduleObj;

      if (!scheduleComponent) {
        return;
      }

      const scheduleInstance = scheduleComponent.ej2Instances;

      if (!scheduleInstance) {
        return;
      }

      const activeZoomLevel = scheduleInstance.zoomLevel;

      if (!activeZoomLevel) {
        return;
      }

      this.updateZoomIndex(activeZoomLevel);
    },
  },
};
</script>
<style>
.timeline-zooming-schedule .e-toolbar-item.zoom-slider-item {
  min-width: 300px;
}

/* Remove the default toolbar button appearance */
.timeline-zooming-schedule .e-toolbar-item.zoom-slider-item .e-tbar-btn {
  width: 100%;
  height: auto;
  padding: 0;
  border: 0;
  background: transparent;
  box-shadow: none;
}

.timeline-zooming-schedule .e-toolbar-item.zoom-slider-item .e-tbar-btn:hover,
.timeline-zooming-schedule .e-toolbar-item.zoom-slider-item .e-tbar-btn:focus {
  background: transparent;
  box-shadow: none;
}

.timeline-zooming-schedule .e-toolbar-item.zoom-slider-item .e-tbar-btn-text {
  width: 100%;
}

/* Zoom label and Slider layout */
.timeline-zooming-schedule .zoom-toolbar-wrapper {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 280px;
  padding: 0 8px;
  box-sizing: border-box;
}

.timeline-zooming-schedule .zoom-level-label {
  flex: 0 0 auto;
  font-size: 12px;
  font-weight: 600;
  white-space: nowrap;
}

/*
* The Slider creates .e-slider-container as the parent
* wrapper of #zoom-slider.
*/
.timeline-zooming-schedule .zoom-toolbar-wrapper > .e-slider-container {
  flex: 1 1 auto;
  width: 200px;
  min-width: 200px;
  margin: 0;
}

/* Actual Slider element */
.timeline-zooming-schedule .zoom-toolbar-wrapper #zoom-slider.e-slider {
  width: 100%;
}

/* Resource header indent */
.timeline-zooming-schedule.e-schedule .e-resource-header-indent,
.timeline-zooming-schedule.e-schedule .e-resource-cells.e-parent-node .e-resource-text,
.timeline-zooming-schedule.e-schedule .e-resource-header-table .e-resource-header-indent {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  font-size: 13px;
  font-weight: 600;
  color: #333;
  text-transform: uppercase;
  letter-spacing: 0.4px;
}

.timeline-zooming-schedule .resource-header-text {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  font-size: 13px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.4px;
}

/* Display Staff only in the first timeline header row */
.timeline-zooming-schedule
  .e-left-indent-wrap
  tbody
  tr:not(:first-child)
  .resource-header-text {
  display: none;
}

/* Fallback for an alternate Scheduler header structure */
.timeline-zooming-schedule
  .e-resource-left-td:not(:first-child)
  .resource-header-text {
  display: none;
}

/* Resource avatar, name, and designation */
.timeline-zooming-schedule .resource-template {
  display: flex;
  align-items: center;
  gap: 10px;
  height: 100%;
  padding: 6px 12px;
  box-sizing: border-box;
}

/* Resource avatar wrapper (round, hosts either an image or an initial) */
.timeline-zooming-schedule .resource-avatar {
  position: relative;
  display: flex;
  flex: 0 0 34px;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  overflow: hidden;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.08);
}

/* Round photo of the resource */
.timeline-zooming-schedule .resource-image {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* Colored circle with the resource initial (used when no photo is set) */
.timeline-zooming-schedule .resource-initial {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  color: #fff;
  font-size: 13px;
  font-weight: 600;
  line-height: 1;
}

/* Resource text wrapper */
.timeline-zooming-schedule .resource-details {
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  min-width: 0;
  overflow: hidden;
}

/* Resource name */
.timeline-zooming-schedule .resource-name {
  overflow: hidden;
  font-size: 13px;
  font-weight: 600;
  line-height: 18px;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* Designation badge */
.timeline-zooming-schedule .resource-designation {
  display: inline-flex;
  align-items: center;
  max-width: 100%;
  min-height: 16px;
  margin-top: 3px;
  padding: 0 6px;
  overflow: hidden;
  border: 1px solid #c7d2fe;
  border-radius: 9px;
  background-color: #eef2ff;
  color: #3730a3;
  font-size: 10px;
  font-weight: 500;
  line-height: 14px;
  text-overflow: ellipsis;
  white-space: nowrap;
  box-sizing: border-box;
}

/* Timeline Year appointment subject */
.timeline-zooming-schedule.e-schedule
  .e-timeline-year-view
  .e-appointment
  .e-subject {
  font-size: 12px;
}

/* Hide appointment time only in Timeline Year */
.timeline-zooming-schedule.e-schedule
  .e-timeline-year-view
  .e-appointment
  .e-time {
  display: none;
}

.timeline-zooming-schedule .resource-name {
  padding-left: 6px;
}

.timeline-zooming-schedule.e-rtl .resource-name {
  padding-right: 6px;
}

/* Responsive toolbar Slider */
@media screen and (max-width: 900px) {
  .timeline-zooming-schedule .e-toolbar-item.zoom-slider-item {
    min-width: 250px;
  }

  .timeline-zooming-schedule .zoom-toolbar-wrapper {
    min-width: 230px;
  }

  .timeline-zooming-schedule .zoom-toolbar-wrapper > .e-slider-container {
    width: 150px;
    min-width: 150px;
  }
}
</style>
