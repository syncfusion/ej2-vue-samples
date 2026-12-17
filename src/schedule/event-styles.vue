<template>
  <div class="schedule-vue-sample">
    <div class="col-md-9 control-section">
      <div class="content-wrapper">
        <ejs-schedule id="Schedule" ref="ScheduleObj" cssClass="event-style" height="650px" width="100%"
          :selectedDate="selectedDate" :currentView="currentView" :views="views"
          :startHour="startHour" :endHour="endHour" :timeScale="timeScale"
          :eventSettings="eventSettings" :group="group"
          :eventRendered="onEventRendered">
          <e-views>
            <e-view option="TimelineDay"></e-view>
            <e-view option="TimelineWeek"></e-view>
          </e-views>
          <e-resources>
            <e-resource field="ResourceId" title="Resource" name="Resources"
              :dataSource="resources" textField="name" idField="id" colorField="EventColor">
            </e-resource>
          </e-resources>
        </ejs-schedule>
      </div>
    </div>
    <div class="col-lg-3 property-section">
      <table id="property" title="Properties" style="width: 100%">
        <tbody>
          <tr style="height: 50px">
            <td style="width: 100%">
              <div>
                <label>Event Style</label>
                <ejs-dropdownlist id="style-picker-prop" :dataSource="styleOptions" :fields="dropdownFields" :value="eventStyle" :width="'100%'" :change="onStyleChange"></ejs-dropdownlist>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <div id="action-description">
      <p>This demo showcases the different ways of styling the events that are displayed on Scheduler. The style of
        the events can be changed dynamically with the help of the <code>eventRendered</code> event of the Scheduler.
      </p>
    </div>
    <div id="description">
      <p>
        In this demo, an event style (filled, bordered, traced, outlined, tonal, indented, rounded, line or
        dashed) can be selected. The event style changes only the appearance of the appointments. Their colors are
        bound to the <code>colorField</code> of the resource, so each resource keeps its own color in every style.
        The <code>eventRendered</code> event is used to apply the selected CSS classes to the appointment elements, and
        <code>refreshEvents</code> re-applies the styling when the selection changes.
      </p>
      <p>Looking for the full Vue Scheduler component overview, features, pricing, and documentation? Visit our <a href="https://www.syncfusion.com/scheduler-sdk/vue-scheduler">Vue Scheduler</a> page.</p>
    </div>
  </div>
</template>

<style>
  /* ---------- resource colours ---------- */
  .ev-color-red          { --c: #f44336; --c-text: #fff; }
  .ev-color-blue         { --c: #2196f3; --c-text: #fff; }
  .ev-color-green        { --c: #4caf50; --c-text: #fff; }
  .ev-color-orange       { --c: #ff9800; --c-text: #222; }
  .ev-color-purple       { --c: #9c27b0; --c-text: #fff; }
  .ev-color-teal         { --c: #009688; --c-text: #fff; }

  /* ---------- shared appointment reset ---------- */
  .e-schedule.event-style .e-appointment[class*='ev-style-'] {
    --c-dark: color-mix(in srgb, var(--c) 55%, #000);
    --c-tint: color-mix(in srgb, var(--c) 20%, #fff);
    border: 0;
    box-shadow: none;
    border-radius: 3px;
  }
  .e-schedule.event-style .e-appointment[class*='ev-style-'] .e-subject,
  .e-schedule.event-style .e-appointment[class*='ev-style-'] .e-time { color: inherit; }

  /* filled: solid fill */
  .e-schedule.event-style .e-appointment.ev-style-filled { background: var(--c); color: var(--c-text); }

  /* bordered: tint fill + thick left border */
  .e-schedule.event-style .e-appointment.ev-style-bordered {
    background: var(--c-tint) !important; color: #222; border-left: 5px solid var(--c) !important;
  }

  /* traced: tint fill + thin outline */
  .e-schedule.event-style .e-appointment.ev-style-traced {
    background: var(--c-tint) !important; color: var(--c-dark); border: 1px solid var(--c) !important;
  }

  /* outlined: transparent fill + 2px outline */
  .e-schedule.event-style .e-appointment.ev-style-outlined {
    background: transparent !important; color: var(--c-dark); border: 2px solid var(--c) !important;
  }

  /* tonal: tint fill, no border */
  .e-schedule.event-style .e-appointment.ev-style-tonal { background: var(--c-tint) !important; color: var(--c-dark); }

  /* indented: tint fill pressed into the row */
  .e-schedule.event-style .e-appointment.ev-style-indented {
    background: var(--c-tint) !important; color: var(--c-dark);
    box-shadow: inset 0 2px 5px rgba(0,0,0,.3), inset 4px 0 0 var(--c);
  }

  /* rounded: solid pill */
  .e-schedule.event-style .e-appointment.ev-style-rounded {
    background: var(--c) !important; color: var(--c-text); border-radius: 14px;
  }

  /* line: no fill, thick bar along the bottom */
  .e-schedule.event-style .e-appointment.ev-style-line {
    background: transparent !important; color: #222; border-radius: 0;
    box-shadow: inset 0 -4px 0 var(--c);
  }

  /* dashed: tint fill + dashed outline */
  .e-schedule.event-style .e-appointment.ev-style-dashed {
    background: var(--c-tint) !important; color: var(--c-dark); border: 2px dashed var(--c) !important;
  }

  /* keep the selection state visible */
  .e-schedule.event-style .e-appointment.e-appointment-border { outline: 2px solid #000; outline-offset: 1px; }
  /* While dragging/resizing, the scheduler adds an inline "border: 0px" to the clone (and its theme may reset
     background/shadow); re-apply the selected style on the clone so the borders are maintained. */
  .e-schedule.event-style .e-appointment.e-schedule-event-clone.ev-style-bordered { border: 0 !important; border-left: 5px solid var(--c) !important; }
  .e-schedule.event-style .e-appointment.e-schedule-event-clone.ev-style-traced { border: 1px solid var(--c) !important; }
  .e-schedule.event-style .e-appointment.e-schedule-event-clone.ev-style-outlined { border: 2px solid var(--c) !important; }
  .e-schedule.event-style .e-appointment.e-schedule-event-clone.ev-style-dashed { border: 2px dashed var(--c) !important; }
  .e-schedule.event-style .e-appointment.e-schedule-event-clone.ev-style-filled { background: var(--c) !important; color: var(--c-text); }
  .e-schedule.event-style .e-appointment.e-schedule-event-clone.ev-style-indented { box-shadow: inset 0 2px 5px rgba(0,0,0,.3), inset 4px 0 0 var(--c) !important; }
  .e-schedule.event-style .e-appointment.e-schedule-event-clone.ev-style-line { box-shadow: inset 0 -4px 0 var(--c) !important; }

  /* line style has a transparent background, so keep the theme text color (visible in dark themes). */
  .e-schedule.event-style .e-appointment.ev-style-line,
  .e-dark-mode .e-schedule.event-style .e-appointment.ev-style-line {
      color: inherit !important;
  }
</style>

<script>
import { ScheduleComponent, ViewDirective, ViewsDirective, ResourceDirective, ResourcesDirective, TimelineViews, Resize, DragAndDrop } from "@syncfusion/ej2-vue-schedule";
import { DropDownListComponent } from "@syncfusion/ej2-vue-dropdowns";

const STYLES = [
  'filled', 'bordered', 'traced', 'outlined', 'tonal',
  'indented', 'rounded', 'line', 'dashed'
];

const resourceList = [
  { id: 1, name: 'Angelo', EventColor: '#f44336', StyleColor: 'red' },
  { id: 2, name: 'Celia', EventColor: '#2196F3', StyleColor: 'blue' },
  { id: 3, name: 'Dan', EventColor: '#4CAF50', StyleColor: 'green' },
  { id: 4, name: 'Emilia', EventColor: '#FF9800', StyleColor: 'orange' },
  { id: 5, name: 'Gloria', EventColor: '#9C27B0', StyleColor: 'purple' },
  { id: 6, name: 'Hitesh', EventColor: '#009688', StyleColor: 'teal' }
];

const today = new Date();
const at = (h, m) => new Date(today.getFullYear(), today.getMonth(), today.getDate(), h, m || 0);

const eventList = [
  { Id: 1, Subject: 'Kick-off', StartTime: at(8), EndTime: at(10), ResourceId: 1 },
  { Id: 2, Subject: 'Design review', StartTime: at(11), EndTime: at(13), ResourceId: 1 },
  { Id: 3, Subject: 'Sprint planning', StartTime: at(9), EndTime: at(11, 30), ResourceId: 2 },
  { Id: 4, Subject: 'Client call', StartTime: at(13), EndTime: at(14, 30), ResourceId: 2 },
  { Id: 5, Subject: 'Workshop', StartTime: at(8, 30), EndTime: at(12), ResourceId: 3 },
  { Id: 6, Subject: 'Retro', StartTime: at(14), EndTime: at(16), ResourceId: 3 },
  { Id: 7, Subject: 'Onboarding', StartTime: at(10), EndTime: at(12), ResourceId: 4 },
  { Id: 8, Subject: 'QA session', StartTime: at(13), EndTime: at(15), ResourceId: 4 },
  { Id: 9, Subject: 'Support', StartTime: at(9), EndTime: at(12), ResourceId: 5 },
  { Id: 10, Subject: 'Release prep', StartTime: at(15), EndTime: at(17), ResourceId: 5 },
  { Id: 11, Subject: 'Demo', StartTime: at(10, 30), EndTime: at(12), ResourceId: 6 },
  { Id: 12, Subject: 'Planning', StartTime: at(14), EndTime: at(16, 30), ResourceId: 6 }
];

export default {
  components: {
    'ejs-schedule': ScheduleComponent,
    'e-view': ViewDirective,
    'e-views': ViewsDirective,
    'e-resource': ResourceDirective,
    'e-resources': ResourcesDirective,
    'ejs-dropdownlist': DropDownListComponent
  },
  data() {
    return {
      eventStyle: 'bordered',
      selectedDate: new Date(),
      currentView: 'TimelineDay',
      views: ['TimelineDay', 'TimelineWeek'],
      startHour: '07:00',
      endHour: '19:00',
      timeScale: { enable: true, interval: 60, slotCount: 2 },
      eventSettings: {
        dataSource: eventList,
        fields: {
          id: 'Id',
          subject: { name: 'Subject' },
          startTime: { name: 'StartTime' },
          endTime: { name: 'EndTime' }
        }
      },
      group: { resources: ['Resources'] },
      resources: resourceList,
      styleOptions: STYLES.map(v => ({ text: v.charAt(0).toUpperCase() + v.slice(1), value: v })),
      dropdownFields: { text: 'text', value: 'value' }
    };
  },
  provide: {
    schedule: [TimelineViews, Resize, DragAndDrop]
  },
  methods: {
    onStyleChange(args) {
      this.eventStyle = args.value;
      this.$refs.ScheduleObj.refreshEvents();
    },
    onEventRendered(args) {
      const eventData = args.data;

      const resource = this.resources.find(
        (item) => item.id === eventData.ResourceId
      );

      const color = resource?.StyleColor ?? 'blue';

      args.element.className = args.element.className
        .split(' ')
        .filter(
          (className) =>
            !className.startsWith('ev-style-') &&
            !className.startsWith('ev-color-')
        )
        .join(' ');

      args.element.classList.add(
        'ev-style-' + this.eventStyle,
        'ev-color-' + color
      );

      // Provides a 2px visual gap between adjacent timeline appointments.
      const appointmentWidth = parseFloat(args.element.style.width);
      if (!isNaN(appointmentWidth) && appointmentWidth > 2) {
          args.element.style.width = (appointmentWidth - 2) + 'px';
      }
    }
  }
}
</script>