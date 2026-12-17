<template>
  <div class="schedule-vue-sample">
    <div class="col-lg-12 control-section">
      <div class="content-wrapper partner-scheduler-wrapper">
        <div class="partner-scheduler-container">
          <ejs-schedule
            id="Scheduler1"
            ref="scheduler1"
            width="100%"
            height="375px"
            :selectedDate="selectedDate"
            :currentView="currentView"
            :timeScale="timeScale"
            startHour="06:00"
            endHour="20:00"
            :showHeaderBar="true"
            :rowAutoHeight="true"
            :group="group"
            :eventSettings="eventSettings1"
            :resourceHeaderTemplate="'resourceHeaderTemplate'"
            :eventRendered="onEventRendered"
            :scrollChange="onScheduler1ScrollChange"
            :actionComplete="onActionComplete1"
          >
            <template v-slot:resourceHeaderTemplate="{ data }">
              <div class="template-wrap">
                <div :class="['resource-image', getEmployeeImage(data)]"></div>
                <div class="resource-details">
                  <div class="resource-name">{{ getEmployeeName(data) }}</div>
                  <div class="resource-designation">{{ getEmployeeRole(data) }}</div>
                </div>
              </div>
            </template>
            <e-views>
              <e-view option="TimelineWeek"></e-view>
            </e-views>
            <e-resources>
              <e-resource
                field="ResourceId"
                title="Resource"
                name="Projects"
                :allowMultiple="false"
                :dataSource="schedule1Resources"
                textField="Text"
                idField="Id"
                colorField="Color"
              ></e-resource>
            </e-resources>
          </ejs-schedule>
          <ejs-schedule
            id="Scheduler2"
            ref="scheduler2"
            width="100%"
            height="300px"
            :selectedDate="selectedDate"
            :currentView="currentView"
            :timeScale="timeScale"
            startHour="06:00"
            endHour="20:00"
            :showHeaderBar="true"
            :rowAutoHeight="true"
            :group="group"
            :eventSettings="eventSettings2"
            :resourceHeaderTemplate="'resourceHeaderTemplate'"
            :eventRendered="onEventRendered"
            :scrollChange="onScheduler2ScrollChange"
            :actionComplete="onActionComplete2"
          >
            <template v-slot:resourceHeaderTemplate="{ data }">
              <div class="template-wrap">
                <div :class="['resource-image', getEmployeeImage(data)]"></div>
                <div class="resource-details">
                  <div class="resource-name">{{ getEmployeeName(data) }}</div>
                  <div class="resource-designation">{{ getEmployeeRole(data) }}</div>
                </div>
              </div>
            </template>
            <e-views>
              <e-view option="TimelineWeek"></e-view>
            </e-views>
            <e-resources>
              <e-resource
                field="ResourceId"
                title="Resource"
                name="Projects"
                :allowMultiple="false"
                :dataSource="schedule2Resources"
                textField="Text"
                idField="Id"
                colorField="Color"
              ></e-resource>
            </e-resources>
          </ejs-schedule>
        </div>
      </div>
    </div>
    <div id="action-description">
      <p>
          This sample demonstrates how two Scheduler instances that stay synchronized. Scrolling (horizontal and
          vertical), date and view navigation, and creating, editing, or deleting appointments in one Scheduler are
          reflected in the other. Each Scheduler shows a different set of resources, so multiple teams can be compared
          side by side on the same timeline.
      </p>
    </div>
    <div id="description">
      <p>
          The <code>ScrollTracker</code> module is injected to stay synchronized two Scheduler instances while scrolling. When the <code>scrollChange</code> event is
          triggered, the current scroll position is applied to the partner Scheduler with the
          <code>setScrollPosition</code> method. A synchronization flag stops the two Schedulers from updating each
          other in a loop, and the flag is reset with <code>requestAnimationFrame</code>.
      </p>
      <p>
          Both Schedulers use the same appointment data source, so a change made in one is available to the other.
          Navigation and appointment changes are synchronized in the <code>actionComplete</code> event.
      </p>  
      <p>Looking for the full Vue Scheduler component overview, features, pricing, and documentation? Visit our <a href="https://www.syncfusion.com/scheduler-sdk/vue-scheduler" target="_blank" rel="noopener noreferrer">Vue Scheduler</a> page.</p>
    </div>
  </div>
</template>
<script>
import { ScheduleComponent, ViewDirective, ViewsDirective, ResourceDirective, ResourcesDirective, TimelineViews, Resize, DragAndDrop, ScrollTracker } from "@syncfusion/ej2-vue-schedule";

const today = new Date();

function getDate(hours, minutes) {
  return new Date(today.getFullYear(), today.getMonth(), today.getDate(), hours || 0, minutes || 0);
}

const partnerEvents = [
  { Id: 1, Subject: 'First Task', StartTime: getDate(10, 0), EndTime: getDate(12, 0), ResourceId: 1, CategoryColor: '#8e24aa' },
  { Id: 2, Subject: 'Second Task', StartTime: getDate(12, 0), EndTime: getDate(13, 0), ResourceId: 2, CategoryColor: '#3949ab' },
  { Id: 3, Subject: 'Third Task', StartTime: getDate(14, 0), EndTime: getDate(16, 0), ResourceId: 3, CategoryColor: '#1e88e5' },
  { Id: 4, Subject: 'Fourth Task', StartTime: getDate(8, 0), EndTime: getDate(11, 0), ResourceId: 4, CategoryColor: '#00acc1' },
  { Id: 5, Subject: 'Fifth Task', StartTime: getDate(15, 0), EndTime: getDate(17, 0), ResourceId: 1, CategoryColor: '#43a047' },
  { Id: 6, Subject: 'Sixth Task', StartTime: getDate(16, 0), EndTime: getDate(18, 0), ResourceId: 2, CategoryColor: '#c0ca33' }
];

// Shared resource data for both schedulers
const sharedResources = [
  { Id: 1, Text: 'Arcady', Role: 'Core developer', Color: '#8e24aa' },
  { Id: 2, Text: 'Dave', Role: 'Tech Sales', Color: '#3949ab' },
  { Id: 3, Text: 'Henrik', Role: 'Sales', Color: '#1e88e5' },
  { Id: 4, Text: 'Linda', Role: 'Core developer', Color: '#00acc1' },
  { Id: 5, Text: 'Benjamin', Role: 'Core developer', Color: '#43a047' },
  { Id: 6, Text: 'Chloe', Role: 'Core developer', Color: '#fb8c00' }
];

export default {
  components: {
    'ejs-schedule': ScheduleComponent,
    'e-view': ViewDirective,
    'e-views': ViewsDirective,
    'e-resource': ResourceDirective,
    'e-resources': ResourcesDirective
  },
  data: function () {
    return {
      selectedDate: new Date(),
      currentView: 'TimelineWeek',
      timeScale: { enable: true, interval: 60, slotCount: 1 },
      group: { resources: ['Projects'] },
      schedule1Resources: sharedResources,
      schedule2Resources: sharedResources,
      eventSettings1: {
        dataSource: partnerEvents.map(function (event) { return Object.assign({}, event); }),
        fields: {
          id: 'Id',
          subject: { name: 'Subject', title: 'Task Name' },
          startTime: { name: 'StartTime', title: 'Start Time' },
          endTime: { name: 'EndTime', title: 'End Time' }
        }
      },
      eventSettings2: {
        dataSource: partnerEvents.map(function (event) { return Object.assign({}, event); }),
        fields: {
          id: 'Id',
          subject: { name: 'Subject', title: 'Task Name' },
          startTime: { name: 'StartTime', title: 'Start Time' },
          endTime: { name: 'EndTime', title: 'End Time' }
        }
      },
      isScheduler1Syncing: false,
      isScheduler2Syncing: false,
      isNavigationSyncing: false,
      isDataSyncing: false
    };
  },
  provide: {
    schedule: [TimelineViews, Resize, DragAndDrop, ScrollTracker]
  },
  methods: {
    getEmployeeName: function (data) {
      if (!data) {
        return '';
      }
      if (data.resourceData && data.resource && data.resource.textField) {
        return data.resourceData[data.resource.textField] || '';
      }
      return data.resourceName || (data.resourceData ? data.resourceData.Text : '') || '';
    },
    getEmployeeImage: function (data) {
      const name = this.getEmployeeName(data);
      return name ? name.toLowerCase().replace(/\s+/g, '-') : '';
    },
    getEmployeeRole: function (data) {
      return data && data.resourceData && data.resourceData.Role ? data.resourceData.Role : '';
    },
    onEventRendered: function (args) {
      const color = args.data.CategoryColor;
      if (color) {
        args.element.style.backgroundColor = color;
        args.element.style.borderColor = color;
      }
    },
    syncScroll: function (args, target) {
      const left = (args.position && typeof args.position.left === 'number') ? args.position.left : args.left;
      target.setScrollPosition({ region: args.region, top: args.position.top, left: left });
    },
    onScheduler1ScrollChange: function (args) {
      if (this.isScheduler2Syncing) {
        return;
      }
      this.isScheduler1Syncing = true;
      this.syncScroll(args, this.$refs.scheduler2.ej2Instances);
      window.requestAnimationFrame(() => { this.isScheduler1Syncing = false; });
    },
    onScheduler2ScrollChange: function (args) {
      if (this.isScheduler1Syncing) {
        return;
      }
      this.isScheduler2Syncing = true;
      this.syncScroll(args, this.$refs.scheduler1.ej2Instances);
      window.requestAnimationFrame(() => { this.isScheduler2Syncing = false; });
    },
    onActionComplete: function (args, partner) {
      var isDataAction = args.requestType === 'eventChanged' || args.requestType === 'eventCreated' || args.requestType === 'eventRemoved';
      if (isDataAction && this.isDataSyncing) {
        // Change forwarded from the partner scheduler; do not send it back.
        this.isDataSyncing = false;
        return;
      }
      if (args.requestType === 'eventCreated' && args.addedRecords && args.addedRecords.length) {
        this.isDataSyncing = true;
        partner.addEvent(args.addedRecords.map(function (event) { return Object.assign({}, event); }));
      } else if (args.requestType === 'eventChanged' && args.changedRecords && args.changedRecords.length) {
        this.isDataSyncing = true;
        partner.saveEvent(args.changedRecords.map(function (event) { return Object.assign({}, event); }));
      } else if (args.requestType === 'eventRemoved' && args.deletedRecords && args.deletedRecords.length) {
        this.isDataSyncing = true;
        partner.deleteEvent(args.deletedRecords.map(function (event) { return Object.assign({}, event); }));
      }
      if (args.requestType === 'viewNavigate' || args.requestType === 'dateNavigate') {
        this.syncPartnerSchedulers();
      }
    },
    onActionComplete1: function (args) {
      this.onActionComplete(args, this.$refs.scheduler2.ej2Instances);
    },
    onActionComplete2: function (args) {
      this.onActionComplete(args, this.$refs.scheduler1.ej2Instances);
    },
    syncPartnerSchedulers: function () {
      if (this.isNavigationSyncing) {
        return;
      }
      this.isNavigationSyncing = true;
      const scheduler1 = this.$refs.scheduler1.ej2Instances;
      const scheduler2 = this.$refs.scheduler2.ej2Instances;
      scheduler2.currentView = scheduler1.currentView;
      scheduler2.selectedDate = new Date(scheduler1.selectedDate);
      scheduler2.dataBind();
      window.requestAnimationFrame(() => { this.isNavigationSyncing = false; });
    }
  }
};
</script>
<style>
.partner-scheduler-wrapper {
  padding: 10px 0;
}

.partner-scheduler-container {
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  background: #ffffff;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
  overflow: visible;
}

#Scheduler1 {
  border-bottom: 1px solid #e2e8f0;
  margin-bottom: 24px;
}

/* Secondary partner scheduler hides top date header to share timeline with primary */
#Scheduler2 .e-date-header-wrap,
#Scheduler2 .e-schedule-toolbar {
  display: none !important;
}

.partner-scheduler-container .e-schedule .e-timeline-view .e-date-header-wrap table col,
.partner-scheduler-container .e-schedule .e-timeline-view .e-content-wrap table col {
  width: 100px;
}

.partner-scheduler-container .e-schedule .e-timeline-view .e-resource-left-td {
  width: 170px;
}

.partner-scheduler-container .e-schedule .e-timeline-view .e-work-cells,
.partner-scheduler-container .e-schedule .e-timeline-view .e-resource-cells {
  height: 60px;
}

#Scheduler1 {
  height: 415px !important;
}

#Scheduler2 {
  height: 305px !important;
}

.partner-scheduler-container .template-wrap {
  display: flex;
  align-items: center;
  padding: 6px 12px;
  height: 100%;
  box-sizing: border-box;
}

.partner-scheduler-container .resource-image {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  background-repeat: no-repeat;
  background-size: cover;
  background-position: center;
  flex-shrink: 0;
  margin-right: 10px;
}

.partner-scheduler-container .resource-image.arcady { background-image: url('./images/will-smith.png'); }
.partner-scheduler-container .resource-image.dave { background-image: url('./images/robson.png'); }
.partner-scheduler-container .resource-image.henrik { background-image: url('./images/James.png'); }
.partner-scheduler-container .resource-image.linda { background-image: url('./images/alice.png'); }
.partner-scheduler-container .resource-image.maxim { background-image: url('./images/laura.png'); }
.partner-scheduler-container .resource-image.mike { background-image: url('./images/robert.png'); }
.partner-scheduler-container .resource-image.lee { background-image: url('./images/margaret.png'); }
.partner-scheduler-container .resource-image.benjamin { background-image: url('./images/David.png'); }
.partner-scheduler-container .resource-image.chloe { background-image: url('./images/Emma.png'); }
.partner-scheduler-container .resource-image.robson { background-image: url('./images/robson.png'); }
.partner-scheduler-container .resource-image.olivia { background-image: url('./images/Olivia.png'); }

.partner-scheduler-container .resource-details {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.partner-scheduler-container .resource-name {
  font-weight: 600;
  font-size: 13px;
  color: #1e293b;
  line-height: 1.3;
}

.partner-scheduler-container .resource-designation {
  font-size: 11px;
  color: #64748b;
  line-height: 1.2;
}

.partner-scheduler-container .e-schedule .e-timeline-view .e-appointment {
  border-radius: 4px;
  font-size: 12px;
}

.bootstrap5-dark .partner-scheduler-container,
.tailwind-dark .partner-scheduler-container,
.material-dark .partner-scheduler-container,
.material3-dark .partner-scheduler-container,
.fluent2-dark .partner-scheduler-container,
.fluent2-highcontrast .partner-scheduler-container {
  background: #1e293b;
  border-color: #334155;
}

.bootstrap5-dark #Scheduler1,
.tailwind-dark #Scheduler1,
.material-dark #Scheduler1,
.material3-dark #Scheduler1,
.fluent2-dark #Scheduler1,
.fluent2-highcontrast #Scheduler1 {
  border-bottom-color: #334155;
}

.bootstrap5-dark .partner-scheduler-container .resource-name,
.tailwind-dark .partner-scheduler-container .resource-name,
.material-dark .partner-scheduler-container .resource-name,
.material3-dark .partner-scheduler-container .resource-name,
.fluent2-dark .partner-scheduler-container .resource-name,
.fluent2-highcontrast .partner-scheduler-container .resource-name {
  color: #f1f5f9;
}

.bootstrap5-dark .partner-scheduler-container .resource-designation,
.tailwind-dark .partner-scheduler-container .resource-designation,
.material-dark .partner-scheduler-container .resource-designation,
.material3-dark .partner-scheduler-container .resource-designation,
.fluent2-dark .partner-scheduler-container .resource-designation,
.fluent2-highcontrast .partner-scheduler-container .resource-designation {
  color: #94a3b8;
}

@media (max-width: 768px) {
  .partner-scheduler-container .e-schedule .e-timeline-view .e-resource-left-td {
    width: 100px;
  }

  .partner-scheduler-container .resource-image {
    width: 28px;
    height: 28px;
    margin-right: 6px;
  }

  .partner-scheduler-container .resource-designation {
    display: none;
  }
}
</style>
