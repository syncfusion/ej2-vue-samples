<template>
  <div class="schedule-vue-sample">
    <div class="col-lg-12 control-section">
      <div class="content-wrapper">
        <ejs-schedule
          id="Schedule"
          ref="ScheduleObj"
          width="100%"
          height="650px"
          cssClass="frozen-rows-schedule"
          :selectedDate="selectedDate"
          :currentView="currentView"
          :rowAutoHeight="false"
          :allowDragAndDrop="true"
          :allowResizing="true"
          :group="group"
          :eventSettings="eventSettings"
          :resourceHeaderTemplate="'resourceHeaderTemplate'"
          :actionBegin="onActionBegin"
        >
          <template v-slot:resourceHeaderTemplate="{ data }">
            <div class="member-header">
              <span
                :class="['member-fav', { pinned: data.isFixed }]"
                :title="data.isFixed ? 'Click to unpin' : 'Click to pin'"
                role="button"
                tabindex="0"
                @click="togglePin($event, data)"
                @keydown="togglePin($event, data)"
              >{{ data.isFixed ? '&#9733;' : '&#9734;' }}</span>
              <div
                class="member-avatar"
                :style="{ background: data.resourceData.color }"
              >
                {{ data.resourceData.text.charAt(0) }}
              </div>
              <div class="member-info">
                <span class="member-name">{{ data.resourceData.text }}</span>
                <span class="member-designation">{{ data.resourceData.designation }}</span>
              </div>
            </div>
          </template>
          <e-views>
            <e-view option="TimelineDay"></e-view>
            <e-view option="TimelineWeek"></e-view>
          </e-views>
          <e-resources>
            <e-resource
              field="MemberId"
              title="Team Member"
              name="Members"
              :allowMultiple="false"
              :dataSource="resourceDataSource"
              textField="text"
              idField="id"
              colorField="color"
              fixedField="fixed"
            >
            </e-resource>
          </e-resources>
        </ejs-schedule>
        <ejs-toast
          ref="pinLimitToast"
          id="fixed-row-limit-toast"
          title="Resource limit reached"
          content="Maximum of 3 resources can be pinned."
          cssClass="e-toast-warning"
          :position="{ X: 'Right', Y: 'Top' }"
          :newestOnTop="true"
          :showCloseButton="true"
          :timeOut="3000"
          target=".frozen-rows-schedule"
        >
        </ejs-toast>
      </div>
    </div>

    <div id="action-description">
      <p>
        This demo showcases the Scheduler Frozen Rows capability with a dedicated Fav
        column. Critical team members &mdash; managers and leads &mdash; remain pinned at the
        top while the rest of the team scrolls independently, keeping high-priority
        schedules always visible in large resource-oriented timeline layouts.
      </p>
    </div>

    <div id="description">
      <p>
        In this example, the Scheduler opens in <code>TimelineWeek</code> view and also
        supports <code>TimelineDay</code>. The Engineering Manager, Delivery Lead and
        Product Manager are pinned by default, with a starred (<b>&#9733;</b>) Fav column
        that visually distinguishes pinned resources from unpinned ones (<b>&#9734;</b>).
        The <code>actionBegin</code> handler limits the pinned region to a maximum of 3 rows.
      </p>
      <p><b>How frozen rows work</b></p>
      <p>
        The <code>fixedField</code> of a resource collection maps to a boolean field
        that marks rows to pin. The <code>group.fixedRows</code> settings control the
        frozen region: <code>enable</code> turns it on or off,
        <code>showSeparator</code> draws a separator between the two sections, and
        <code>separatorTemplate</code> customises the separator content. The
        <code>FixedRows</code> module (injected alongside the timeline views) is
        required.
      </p>
      <p><b>Fav column and interactive pinning</b></p>
      <p>
        The resource header template includes a star icon: a filled star
        (<b>&#9733;</b>) indicates a pinned resource, while an empty star
        (<b>&#9734;</b>) indicates an unpinned resource. Clicking the star immediately
        moves the resource between the frozen and scrollable sections without a page
        refresh or loading indicator. The template context provides
        <code>isFixed</code>, <code>canPin</code>, <code>canUnpin</code>,
        <code>pin()</code> and <code>unpin()</code>.
      </p>
      <p><b>What stays consistent</b></p>
      <p>
        Frozen rows stay fixed while the rows below scroll vertically. Timeline headers
        and appointments remain aligned between the two regions. Selection, the Quick
        Info popup, event editor, drag-and-drop and resizing work identically in both
        the frozen and scrollable areas. Switching between <code>TimelineDay</code> and
        <code>TimelineWeek</code> keeps all pinned states intact.
      </p>
      <p>Looking for the full Vue Scheduler component overview, features, pricing, and documentation? Visit our <a href="https://www.syncfusion.com/scheduler-sdk/vue-scheduler">Vue Scheduler</a> page.</p>
    </div>
  </div>
</template>

<style>
  /* Resource header: fav star, avatar, name and designation. */
  .frozen-rows-schedule .member-header {
    display: flex;
    align-items: center;
    width: 100%;
    height: 100%;
    gap: 8px;
    overflow: hidden;
    padding: 0 4px;
  }

  /* Fav star column */
  .frozen-rows-schedule .member-fav {
    flex: 0 0 auto;
    width: 22px;
    font-size: 16px;
    text-align: center;
    cursor: pointer;
    user-select: none;
    line-height: 1;
    color: #ccc;
    transition: color 0.15s, transform 0.15s;
  }

  .frozen-rows-schedule .member-fav.pinned {
    color: #f5a623;
  }

  .frozen-rows-schedule .member-fav:hover {
    color: #f5a623;
    transform: scale(1.25);
  }

  .frozen-rows-schedule .member-fav.pinned:hover {
    color: #e8912d;
  }

  /* Avatar circle */
  .frozen-rows-schedule .member-avatar {
    flex: 0 0 auto;
    width: 28px;
    height: 28px;
    border-radius: 50%;
    color: #fff;
    font-size: 13px;
    font-weight: 600;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  /* Name + designation */
  .frozen-rows-schedule .member-info {
    display: flex;
    flex-direction: column;
    min-width: 0;
    flex: 1 1 auto;
    line-height: 1.3;
  }

  .frozen-rows-schedule .member-name {
    font-size: 12px;
    font-weight: 600;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .frozen-rows-schedule .member-designation {
    font-size: 10px;
    opacity: 0.7;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  /*
   * Fixed region: a subtle shadow underneath makes the pinned block
   * stand out from the scrolling rows.
   */
  .frozen-rows-schedule .e-fixed-wrap {
    box-shadow: inset 0 -4px 6px -3px rgba(0, 0, 0, 0.16),
                0 2px 4px rgba(0, 0, 0, 0.08);
  }
</style>

<script>
import {
  ScheduleComponent,
  ViewDirective,
  ViewsDirective,
  ResourceDirective,
  ResourcesDirective,
  TimelineViews,
  Resize,
  DragAndDrop,
  FixedRows
} from '@syncfusion/ej2-vue-schedule';
import { ToastComponent } from '@syncfusion/ej2-vue-notifications';

const members = [
  { id: 1, text: 'Amelia Watson', designation: 'Engineering Manager', color: '#ea7a57', fixed: true },
  { id: 2, text: 'Daniel Carter', designation: 'Delivery Lead', color: '#357cd2', fixed: true },
  { id: 3, text: 'Sophia Reynolds', designation: 'Product Manager', color: '#7fa900', fixed: false },
  { id: 4, text: 'Liam Foster', designation: 'Tech Lead', color: '#df5286', fixed: false },
  { id: 5, text: 'Olivia Bennett', designation: 'Senior Developer', color: '#00bdae', fixed: false },
  { id: 6, text: 'Noah Mitchell', designation: 'Senior Developer', color: '#fec200', fixed: false },
  { id: 7, text: 'Emma Collins', designation: 'Developer', color: '#5978ee', fixed: false },
  { id: 8, text: 'Ethan Brooks', designation: 'Developer', color: '#1aaa55', fixed: false },
  { id: 9, text: 'Ava Morgan', designation: 'Developer', color: '#865fcf', fixed: false },
  { id: 10, text: 'Lucy Hayes', designation: 'QA Lead', color: '#f57f17', fixed: false },
  { id: 11, text: 'Mason Clark', designation: 'QA Engineer', color: '#cb6bb2', fixed: false },
  { id: 12, text: 'Isla Turner', designation: 'UX Designer', color: '#56ca85', fixed: false },
  { id: 13, text: 'Leo Parker', designation: 'UX Designer', color: '#e91e63', fixed: false },
  { id: 14, text: 'Chloe Diaz', designation: 'Scrum Master', color: '#00bcd4', fixed: false },
  { id: 15, text: 'Henry Walsh', designation: 'DevOps Engineer', color: '#ff9800', fixed: false },
  { id: 16, text: 'Grace Simmons', designation: 'Business Analyst', color: '#9c27b0', fixed: false },
  { id: 17, text: 'Oscar Reed', designation: 'Support Engineer', color: '#3f51b5', fixed: false },
  { id: 18, text: 'Ruby Nash', designation: 'Developer', color: '#8bc34a', fixed: false },
  { id: 19, text: 'Aiden Cole', designation: 'Developer', color: '#ff5722', fixed: false },
  { id: 20, text: 'Zoe Ellis', designation: 'Intern', color: '#795548', fixed: false }
];

const primaryBlocks = [
  { subject: 'Sprint Planning', roles: ['Engineering Manager', 'Delivery Lead', 'Product Manager', 'Tech Lead', 'Scrum Master'] },
  { subject: 'Architecture Review', roles: ['Engineering Manager', 'Tech Lead', 'Senior Developer'] },
  { subject: 'Feature Development', roles: ['Tech Lead', 'Senior Developer', 'Developer'] },
  { subject: 'Code Review & Refactoring', roles: ['Senior Developer', 'Developer'] },
  { subject: 'QA Regression Suite', roles: ['QA Lead', 'QA Engineer'] },
  { subject: 'UX Design Sprint', roles: ['UX Designer'] },
  { subject: 'Release Readiness', roles: ['Engineering Manager', 'Delivery Lead', 'QA Lead', 'DevOps Engineer'] },
  { subject: 'CI/CD Pipeline Optimization', roles: ['DevOps Engineer'] },
  { subject: 'Client Demos & Feedback', roles: ['Product Manager', 'Business Analyst'] },
  { subject: 'Scrum Ceremonies', roles: ['Scrum Master'] },
  { subject: 'Support Queue Triage', roles: ['Support Engineer'] },
  { subject: 'Production Deployment', roles: ['DevOps Engineer', 'Tech Lead', 'Engineering Manager'] },
  { subject: 'Performance Tuning', roles: ['Senior Developer', 'QA Engineer'] },
  { subject: 'Research Spike', roles: ['Developer'] },
  { subject: 'Stakeholder Sync', roles: ['Engineering Manager', 'Product Manager', 'Business Analyst'] },
  { subject: 'Mentoring & Onboarding', roles: ['Tech Lead', 'Senior Developer', 'Intern'] },
  { subject: 'Security Audit & Compliance', roles: ['DevOps Engineer', 'Tech Lead', 'Engineering Manager'] },
  { subject: 'Design Review Session', roles: ['UX Designer', 'Product Manager'] },
  { subject: 'Bug Triage', roles: ['QA Lead', 'Developer'] },
  { subject: 'Tech Debt Analysis', roles: ['Tech Lead', 'Senior Developer', 'Developer'] },
  { subject: 'User Story Mapping', roles: ['Product Manager', 'Scrum Master', 'Business Analyst'] },
  { subject: 'API Gateway Migration', roles: ['Senior Developer', 'DevOps Engineer'] },
  { subject: 'Accessibility Audit', roles: ['UX Designer', 'QA Engineer'] },
  { subject: 'Database Optimization', roles: ['Senior Developer', 'Developer', 'QA Engineer'] }
];

const dayPatterns = [
  [4.5, 5], [5, 4.5], [3, 3.5, 3], [6, 3.5],
  [3.5, 6], [4, 5.5], [5.5, 4], [3, 3, 3.5]
];

function getMemberBlocks(designation) {
  return primaryBlocks.filter(function (b) {
    return b.roles.indexOf(designation) !== -1;
  });
}

function getWeekStart() {
  const t = new Date();
  return new Date(t.getFullYear(), t.getMonth(), t.getDate() - ((t.getDay() + 6) % 7));
}

function buildAppointments(weekStart) {
  const appointments = [];
  let id = 1;

  for (let m = 0; m < members.length; m++) {
    const member = members[m];
    const pool = getMemberBlocks(member.designation);

    for (let day = 0; day < 5; day++) {
      const dayDate = new Date(weekStart);
      dayDate.setDate(weekStart.getDate() + day);

      const patternIdx = (member.id * 7 + day * 13) % dayPatterns.length;
      const pattern = dayPatterns[patternIdx];
      let cursor = 9;

      for (let slot = 0; slot < pattern.length; slot++) {
        const duration = pattern[slot];
        const block = pool.length > 0 ?
          pool[(member.id * 3 + day * 5 + slot * 7) % pool.length] :
          { subject: 'Focus Time', roles: [] };
        const start = new Date(dayDate);
        start.setHours(Math.floor(cursor), (cursor % 1) * 60, 0, 0);
        appointments.push({
          Id: id++,
          Subject: block.subject,
          StartTime: start,
          EndTime: new Date(start.getTime() + duration * 60 * 60 * 1000),
          MemberId: member.id
        });
        cursor += duration + 0.5;
      }
    }
  }
  return appointments;
}

const fixedRowsCfg = {
  enable: true,
  showSeparator: true
};

export default {
  components: {
    'ejs-schedule': ScheduleComponent,
    'e-view': ViewDirective,
    'e-views': ViewsDirective,
    'e-resource': ResourceDirective,
    'e-resources': ResourcesDirective,
    'ejs-toast': ToastComponent
  },
  data: function () {
    const weekStart = getWeekStart();
    return {
      selectedDate: new Date(weekStart),
      currentView: 'TimelineWeek',
      group: {
        resources: ['Members'],
        fixedRows: fixedRowsCfg
      },
      resourceDataSource: members,
      eventSettings: {
        dataSource: buildAppointments(weekStart)
      }
    };
  },
  provide: {
    schedule: [TimelineViews, Resize, DragAndDrop, FixedRows]
  },
  methods: {
    togglePin: function (e, data) {
      if (e.type === 'keydown' && e.keyCode !== 13 && e.keyCode !== 32) {
        return;
      }
      e.stopPropagation();
      e.preventDefault();
      if (data.isFixed && data.unpin) {
        data.unpin();
      } else if (!data.isFixed && data.pin) {
        data.pin();
      }
    },
    onActionBegin: function (args) {
      if (args.requestType === 'resourceFix') {
        const scheduleObj = this.$refs.ScheduleObj ? this.$refs.ScheduleObj.ej2Instances : null;
        const fixedCount = scheduleObj && scheduleObj.fixedRowsModule ?
          scheduleObj.fixedRowsModule.getFixedResources().length : 0;
        if (fixedCount >= 3) {
          args.cancel = true;
          if (this.$refs.pinLimitToast) {
            this.$refs.pinLimitToast.show();
          }
        }
      }
    }
  }
};
</script>
