<template>
  <div class="schedule-vue-sample">
    <div class="col-md-9 control-section">
      <div class="content-wrapper">
        <ejs-schedule
          id="Schedule"
          ref="ScheduleObj"
          width="100%"
          height="650px"
          :selectedDate="selectedDate"
          :currentView="currentView"
          :rowAutoHeight="rowAutoHeight"
          :group="group"
          :eventSettings="eventSettings"
          :eventSpacing="eventSpacing"
        >
          <e-views>
            <e-view option="Day"></e-view>
            <e-view option="TimelineDay"></e-view>
            <e-view option="TimelineWeek"></e-view>
          </e-views>
          <e-resources>
            <e-resource
              field="AttendeeId"
              title="Attendee"
              name="Attendees"
              :dataSource="resourceDataSource"
              textField="Text"
              idField="Id"
              colorField="Color"
            >
            </e-resource>
          </e-resources>
        </ejs-schedule>
      </div>
    </div>
    <div class="col-lg-3 property-section event-spacing-property">
      <table id="property" title="Properties" style="width: 100%">
        <tbody>
          <tr>
            <td>
              <div class="property-label" id="gap-label">Event Gap</div>
              <ejs-slider
                id="gap-slider"
                :min="0"
                :max="10"
                :step="2"
                :value="gap"
                type="MinRange"
                :tooltip="tooltipConfig"
                :change="onGapChange"
                aria-labelledby="gap-label"
              ></ejs-slider>
            </td>
          </tr>
          <tr>
            <td>
              <div class="property-label" id="lead-label">Event Leading Space</div>
              <ejs-slider
                id="lead-slider"
                :min="0"
                :max="10"
                :step="2"
                :value="leadingSpace"
                type="MinRange"
                :tooltip="tooltipConfig"
                :change="onLeadingSpaceChange"
                aria-labelledby="lead-label"
              ></ejs-slider>
            </td>
          </tr>
          <tr>
            <td>
              <div class="property-label" id="trail-label">Event Trailing Space</div>
              <ejs-slider
                id="trail-slider"
                :min="0"
                :max="10"
                :step="2"
                :value="trailingSpace"
                type="MinRange"
                :tooltip="tooltipConfig"
                :change="onTrailingSpaceChange"
                aria-labelledby="trail-label"
              ></ejs-slider>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <div id="action-description">
      <p>
        This demo demonstrates the Event Spacing feature of the Vue Scheduler, which allows you to dynamically
        adjust the space between overlapping appointments.
      </p>
    </div>
    <div id="description">
      <p>
        In this demo, overlapping appointments are intentionally placed across multiple resources so that the impact of
        event spacing is clearly visible. The <code>eventSpacing</code> property controls three spacing dimensions:
      </p>
      <ul>
        <li><strong>Gap</strong> — The space in pixels between two adjacent events on the stacking axis.</li>
        <li><strong>Leading Space</strong> — The space reserved before the first column or level of a track.</li>
        <li><strong>Trailing Space</strong> — The space reserved after the last column or level of a track.</li>
      </ul>
      <p>
        Key features demonstrated:
      </p>
      <ul>
        <li>TimelineWeek view is the default, with overlapping appointments across multiple resources.</li>
        <li>Day and TimelineDay views — all with resource grouping.</li>
        <li>Six resources: Nancy, Steven, Janet, Andrew, Michael, and Robert.</li>
        <li><code>rowAutoHeight</code> enabled for clear visibility of spacing changes.</li>
        <li>Slider controls (0 to 10, step 2) for real-time spacing adjustments.</li>
        <li>Spacing settings persist across view switches.</li>
      </ul>
      <p>
        Looking for the full Vue Scheduler component overview, features, pricing, and documentation? Visit our
        <a href="https://www.syncfusion.com/scheduler-sdk/vue-scheduler" target="_blank" rel="noopener noreferrer">
          Vue Scheduler
        </a> page.
      </p>
    </div>
  </div>
</template>

<style>
  /* Event Spacing property-panel styles */
  .event-spacing-property td {
    padding: 18px 16px 14px;
  }

  .event-spacing-property .property-label {
    margin-bottom: 14px;
  }

  .event-spacing-property #gap-slider div,
  .event-spacing-property #lead-slider div,
  .event-spacing-property #trail-slider div {
      padding: 0;
  }
</style>

<script>
import {
  ScheduleComponent,
  ViewDirective,
  ViewsDirective,
  ResourceDirective,
  ResourcesDirective,
  Day,
  TimelineViews,
  Resize,
  DragAndDrop
} from '@syncfusion/ej2-vue-schedule';
import { SliderComponent } from '@syncfusion/ej2-vue-inputs';

export default {
  components: {
    'ejs-schedule': ScheduleComponent,
    'e-view': ViewDirective,
    'e-views': ViewsDirective,
    'e-resource': ResourceDirective,
    'e-resources': ResourcesDirective,
    'ejs-slider': SliderComponent
  },
  data: function () {
    const resourceColors = [
      '#1aaa55', '#357cd2', '#7fa900', '#ea7a57', '#00bdae', '#f57f17'
    ];
    const resourceNames = ['Nancy', 'Steven', 'Janet', 'Andrew', 'Michael', 'Robert'];

    const resourceDataSource = resourceNames.map(function (name, index) {
      return {
        Text: name,
        Id: index + 1,
        Color: resourceColors[index]
      };
    });

    const overlappingSlots = [
      { startH: 9, startM: 0, endH: 12, endM: 0 },
      { startH: 10, startM: 0, endH: 13, endM: 0 },
      { startH: 11, startM: 30, endH: 15, endM: 0 }
    ];

    const appointmentSubjects = [
      'Planning Meeting', 'Design Review', 'Sprint Standup', 'Project Kickoff',
      'Code Review', 'Team Sync', 'Client Meeting', 'QA Testing',
      'Documentation Sprint', 'Lunch & Learn', 'Architecture Discussion', 'Retrospective'
    ];

    const today = new Date();
    const dayOfWeek = today.getDay();
    const mondayOffset = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;
    const weekStart = new Date(today);
    weekStart.setDate(today.getDate() + mondayOffset);

    const eventData = [];
    let id = 1;

    for (let day = 0; day < 7; day++) {
      const currentDate = new Date(weekStart);
      currentDate.setDate(currentDate.getDate() + day);

      for (let rIdx = 0; rIdx < resourceNames.length; rIdx++) {
        for (let a = 0; a < overlappingSlots.length; a++) {
          const slot = overlappingSlots[a];
          const startTime = new Date(currentDate);
          startTime.setHours(slot.startH, slot.startM, 0, 0);
          const endTime = new Date(currentDate);
          endTime.setHours(slot.endH, slot.endM, 0, 0);

          eventData.push({
            Id: id,
            Subject: appointmentSubjects[(rIdx * 3 + a) % appointmentSubjects.length],
            StartTime: startTime,
            EndTime: endTime,
            AttendeeId: rIdx + 1
          });
          id++;
        }
      }
    }

    return {
      selectedDate: today,
      currentView: 'TimelineWeek',
      rowAutoHeight: true,
      group: {
        resources: ['Attendees']
      },
      resourceDataSource: resourceDataSource,
      eventSettings: {
        dataSource: eventData
      },
      gap: 4,
      leadingSpace: 4,
      trailingSpace: 4,
      eventSpacing: {
        gap: 4,
        leadingSpace: 4,
        trailingSpace: 4
      },
      tooltipConfig: {
        placement: 'Before',
        isVisible: true,
        showOn: 'Hover'
      }
    };
  },
  provide: {
    schedule: [Day, TimelineViews, Resize, DragAndDrop]
  },
  methods: {
    onGapChange: function (args) {
      this.gap = args.value;
      this.eventSpacing = {
        gap: this.gap,
        leadingSpace: this.leadingSpace,
        trailingSpace: this.trailingSpace
      };
    },
    onLeadingSpaceChange: function (args) {
      this.leadingSpace = args.value;
      this.eventSpacing = {
        gap: this.gap,
        leadingSpace: this.leadingSpace,
        trailingSpace: this.trailingSpace
      };
    },
    onTrailingSpaceChange: function (args) {
      this.trailingSpace = args.value;
      this.eventSpacing = {
        gap: this.gap,
        leadingSpace: this.leadingSpace,
        trailingSpace: this.trailingSpace
      };
    }
  }
};
</script>
