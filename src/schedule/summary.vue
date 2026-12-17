<template>
    <div class="schedule-vue-sample">
        <div class="col-lg-12 control-section">
            <div class="content-wrapper">
                <ejs-dialog
                    ref="hoursDialogObj"
                    :visible="false"
                    :isModal="true"
                    width="420px"
                    header="Outside Working Hours"
                    content="Events can only be scheduled within working hours"
                    :showCloseIcon="true"
                    :closeOnEscape="true"
                    target="body"
                    :buttons="hoursDialogButtons"
                >
                </ejs-dialog>
                <ejs-schedule
                    id="Schedule"
                    ref="ScheduleObj"
                    cssClass="summary-schedule"
                    width="100%"
                    height="650px"
                    :selectedDate="selectedDate"
                    currentView="TimelineWeek"
                    :firstDayOfWeek="1"
                    startHour="08:00"
                    endHour="18:00"
                    :timeScale="timeScale"
                    :allowDragAndDrop="true"
                    :allowResizing="false"
                    :allowOverlap="false"
                    :rowAutoHeight="false"
                    :resources="resources"
                    :showQuickInfo="false"
                    :eventSettings="eventSettings"
                    :popupOpen="onPopupOpen"
                    :actionBegin="onActionBegin"
                    :dataBound="onDataBound"
                    :actionComplete="onActionComplete"
                >
                    <e-views>
                        <e-view
                            option="Day"
                            displayName="Day"
                            :timeScale="dayTimeScale"
                            :summaryRow="daySummaryRow"
                            :summaryColumn="daySummaryColumn"
                            :group="resourceGroup"
                        ></e-view>
                        <e-view option="Month" displayName="Month" :summaryRow="monthSummaryRow" :summaryColumn="summaryColumn"></e-view>
                        <e-view
                            option="TimelineWeek"
                            displayName="Timeline Week"
                            resourceHeaderTemplate="summaryResourceHeader"
                            :timeScale="weekTimeScale"
                            :summaryRow="timelineSummaryRow"
                            :summaryColumn="summaryColumn"
                            :group="resourceGroup"
                        ></e-view>
                    </e-views>

                    <template v-slot:summaryRowTemplate="{ data }">
                        <div v-if="data.mode === 'Refresh'" class="summary-cell summary-row-cell" :class="'level-' + level(calc(data).utilization)">
                            <template v-if="isCompact()">
                                <span class="summary-value">{{ calc(data).count }}</span>
                                <span class="summary-value">{{ calc(data).hours }}h</span>
                                <span class="summary-value">{{ money(calc(data).revenue) }}</span>
                            </template>
                            <template v-else>
                                <div class="summary-kpi"><span class="summary-kpi-label">Events</span><span class="summary-kpi-value">{{ calc(data).count }}</span></div>
                                <div class="summary-kpi"><span class="summary-kpi-label">Hours</span><span class="summary-kpi-value">{{ calc(data).hours }}h</span></div>
                                <div class="summary-kpi"><span class="summary-kpi-label">Revenue</span><span class="summary-kpi-value">{{ money(calc(data).revenue) }}</span></div>
                            </template>
                        </div>
                    </template>

                    <template v-slot:summaryRowLabelTemplate>
                        <div class="summary-label">
                            <span class="summary-label-line">Events</span>
                            <span class="summary-label-line">Hours</span>
                            <span class="summary-label-line">Revenue</span>
                        </div>
                    </template>

                    <template v-slot:summaryTotalTemplate="{ data }">
                        <div v-if="data.mode === 'Refresh'" class="summary-cell summary-total">
                            <div class="summary-kpi"><span class="summary-kpi-label">Events</span><span class="summary-kpi-value">{{ calc(data).count }}</span></div>
                            <div class="summary-kpi"><span class="summary-kpi-label">Hours</span><span class="summary-kpi-value">{{ calc(data).hours }}h</span></div>
                            <div class="summary-kpi"><span class="summary-kpi-label">Revenue</span><span class="summary-kpi-value">{{ money(calc(data).revenue) }}</span></div>
                        </div>
                    </template>

                    <template v-slot:summaryColumnTemplate="{ data }">
                        <div
                            v-if="data.mode === 'Refresh'"
                            class="summary-cell summary-column-cell"
                            :class="[isCompact() ? 'summary-compact' : '', 'level-' + level(calc(data).utilization)]"
                        >
                            <template v-if="isCompact()">
                                <div class="summary-stat"><span class="summary-kpi-value">{{ calc(data).count }}</span><span class="summary-kpi-label">Tasks</span></div>
                                <div class="summary-stat"><span class="summary-kpi-value">{{ calc(data).hours }}h</span><span class="summary-kpi-label">Hours</span></div>
                                <div class="summary-stat"><span class="summary-kpi-value">{{ calc(data).utilization }}%</span><span class="summary-kpi-label">Util</span></div>
                            </template>
                            <template v-else>
                                <div class="summary-kpi"><span class="summary-kpi-label">Tasks</span><span class="summary-kpi-value">{{ calc(data).count }}</span></div>
                                <div class="summary-kpi"><span class="summary-kpi-label">Hours</span><span class="summary-kpi-value">{{ calc(data).hours }}h</span></div>
                                <div class="summary-kpi summary-util"><span class="summary-kpi-label">Util</span><span class="summary-kpi-value">{{ calc(data).utilization }}%</span></div>
                                <div class="summary-bar"><div class="summary-bar-fill" :style="{ width: calc(data).utilization + '%' }"></div></div>
                            </template>
                        </div>
                    </template>

                    <template v-slot:summaryColumnLabelTemplate>
                        <div class="summary-label summary-label-column">Summary</div>
                    </template>

                    <template v-slot:summaryMonthRowTemplate="{ data }">
                        <div
                            v-if="data.mode === 'Refresh'"
                            class="summary-cell summary-row-cell summary-month-cell"
                            :class="'level-' + level(calc(data).utilization)"
                        >
                            <span class="summary-value">{{ calc(data).count }} Tasks</span>
                        </div>
                    </template>

                    <template v-slot:summaryMonthTotalTemplate="{ data }">
                        <div v-if="data.mode === 'Refresh'" class="summary-cell summary-total">
                            <div class="summary-kpi"><span class="summary-kpi-label">Hours</span><span class="summary-kpi-value">{{ calc(data).hours }}h</span></div>
                        </div>
                    </template>

                    <template v-slot:summaryResourceHeader="{ data }">
                        <div class="summary-resource">
                            <span class="summary-avatar" :style="{ background: data.resourceData.color }">{{ initialOf(data) }}</span>
                            <span class="summary-resource-info">
                                <span class="summary-resource-name">{{ resourceName(data) }}</span>
                                <span v-if="data.resourceData.role" class="summary-resource-role">{{ data.resourceData.role }}</span>
                            </span>
                        </div>
                    </template>
                </ejs-schedule>
            </div>
        </div>

        <div id="action-description">
            <p>
                This sample demonstrates a summary row and summary column that show multiple KPIs in the Scheduler. In this sample,
                the summary row shows the appointments, hours, and revenue for each time slot, and the
                summary column shows the tasks, hours, and utilization for each team member in Timeline week view. In the Day view, the summary row
                covers the whole day, and the summary column covers each hour. In the Month view, the summary row shows the number of tasks for each day,
                and the grand total cell shows the total hours for the month.
            </p>
        </div>

        <div id="description">
            <p>
                The <code>Summary</code> module is injected, and the summary is enabled with the <code>enable</code> option of
                <code>summaryRow</code> and <code>summaryColumn</code>, configured separately for each view. The
                <code>cellUnit</code> option defines the range each summary cell covers. In the Day view, the summary row uses
                <code>Week</code> (the whole day) and the summary column uses <code>MajorSlot</code> (one hour). In the
                Timeline Week view, the summary row uses <code>Hour</code> (one time slot) and the summary column uses the default
                cell unit (one team member row). The grand total is shown where the summary row and column meet.
            </p>
            <p>
                The Month view has a summary row only, with a <code>template</code> that shows the number of tasks for each day and a
                <code>totalTemplate</code> that shows the hours for the visible month. The <code>group</code> option is set on the
                Day and Timeline Week views, so the Month view is not grouped by resource.
            </p>
            <p>
                Summary cells are rendered with the <code>template</code>, <code>labelTemplate</code>, and
                <code>totalTemplate</code> options. The template receives the time range, resource data, and appointments of
                the cell, so several KPIs can be shown in one cell.
            </p>
            <p>Looking for a complete overview of the Vue Scheduler component, including its features, documentation, demos, and pricing? Visit the <a href="https://www.syncfusion.com/scheduler-sdk/vue-scheduler" target="_blank">Vue Scheduler</a> page.</p>
        </div>
    </div>
</template>

<style>
    .summary-schedule .summary-resource { display: flex; align-items: center; gap: 8px; padding: 0 4px; height: 100%; }
    .summary-schedule .summary-avatar { flex: 0 0 auto; width: 28px; height: 28px; border-radius: 50%; color: #fff; font-size: 13px; font-weight: 600; display: flex; align-items: center; justify-content: center; }
    .summary-schedule .summary-resource-info { display: flex; flex-direction: column; min-width: 0; line-height: 1.3; }
    .summary-schedule .summary-resource-name { font-size: 12px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .summary-schedule .summary-resource-role { font-size: 10px; opacity: 0.7; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .summary-schedule .summary-cell { display: flex; flex-direction: column; justify-content: center; gap: 2px; width: 100%; height: 100%; padding: 3px 6px; font-size: 11px; box-sizing: border-box; overflow: hidden; }
    .summary-schedule .summary-kpi { display: flex; justify-content: space-between; align-items: baseline; gap: 6px; white-space: nowrap; line-height: 1.35; }
    .summary-schedule .summary-kpi-label { font-size: 10px; opacity: 0.7; }
    .summary-schedule .summary-kpi-value { font-weight: 600; }
    .summary-schedule .summary-row-cell .summary-value { text-align: center; font-weight: 600; line-height: 1.35; white-space: nowrap; }
    .summary-schedule .summary-compact { flex-direction: row; justify-content: space-around; align-items: center; gap: 4px; padding: 3px 2px; }
    .summary-schedule .summary-stat { display: flex; flex-direction: column; align-items: center; line-height: 1.25; min-width: 0; }
    .summary-schedule .summary-bar { height: 4px; border-radius: 2px; background: rgba(0, 0, 0, 0.1); overflow: hidden; }
    .summary-schedule .summary-bar-fill { height: 100%; background: #0061d9; }
    .summary-schedule .summary-total { font-weight: 600; }
    .summary-schedule .summary-label { display: flex; flex-direction: column; justify-content: center; gap: 2px; width: 100%; height: 100%; padding: 3px 6px; box-sizing: border-box; font-size: 11px; font-weight: 600; line-height: 1.35; white-space: nowrap; overflow: hidden; }
    .summary-schedule .summary-label-column { align-items: center; text-align: center; }
    .e-bigger .custom-field-container { padding-bottom: 10px; }
</style>

<script>
    import { extend, createElement } from '@syncfusion/ej2-base';
    import { NumericTextBox } from '@syncfusion/ej2-inputs';
    import { ScheduleComponent, ViewsDirective, ViewDirective, Day, TimelineViews, Month, Resize, DragAndDrop, Summary } from '@syncfusion/ej2-vue-schedule';
    import { DialogComponent } from '@syncfusion/ej2-vue-popups';

    const members = [
        { id: 1, text: 'Amelia Watson', teamId: 1, role: 'Tech Lead', color: '#357cd2' },
        { id: 2, text: 'Daniel Carter', teamId: 1, role: 'Developer', color: '#5978ee' },
        { id: 3, text: 'Isla Turner', teamId: 2, role: 'UX Designer', color: '#df5286' },
        { id: 4, text: 'Leo Parker', teamId: 2, role: 'UI Designer', color: '#865fcf' },
        { id: 5, text: 'Oscar Reed', teamId: 3, role: 'Support Engineer', color: '#1aaa55' },
        { id: 6, text: 'Ruby Nash', teamId: 3, role: 'Success Manager', color: '#00bdae' },
        { id: 7, text: 'Ethan Scott', teamId: 1, role: 'Senior Developer', color: '#ea7a57' },
        { id: 8, text: 'Sophia Green', teamId: 2, role: 'Product    Designer', color: '#7fa900' },
        { id: 9, text: 'Liam Cooper', teamId: 3, role: 'Support     Specialist', color: '#8e24aa' },
        { id: 10, text: 'Mia Brooks', teamId: 1, role: 'QA Engineer', color: '#f57c00' }
    ];
    /* Billing rate per hour for each team, used to calculate the revenue KPI. */
    const hourlyRate = { 1: 120, 2: 95, 3: 60 };
    const subjects = {
        1: ['Sprint Planning', 'Feature Development', 'Code Review', 'Architecture Review', 'Release Readiness'],
        2: ['Design Sprint', 'Prototype Review', 'User Research', 'Design System Update', 'Usability Testing'],
        3: ['Customer Onboarding', 'Ticket Triage', 'Escalation Call', 'Product Training', 'Feedback Review']
    };
    /* The week always starts on Monday of the current week, so the sample shows live data. */
    const today = new Date();
    const weekStart = new Date(today.getFullYear(), today.getMonth(), today.getDate() - ((today.getDay() + 6) % 7));
    /* Deterministic pseudo random generator keeps the layout stable between renders of the same day. */
    const seeded = function (seed) {
        const x = Math.sin(seed) * 10000;
        return x - Math.floor(x);
    };
    /* Generates appointments for every member for the full month, including the current day. */
    const buildAppointments = function () {
        const data = [];
        let id = 1;
        const daySeed = weekStart.getFullYear() * 400 + weekStart.getMonth() * 31 + weekStart.getDate();
        members.forEach(function (member) {
            for (let day = 0; day < 31; day++) {
                const weekend = day > 4;
                const count = weekend ? (seeded(daySeed + member.id * 7 + day) > 0.7 ? 1 : 0)
                    : 2 + Math.floor(seeded(daySeed + member.id * 11 + day * 3) * 3);
                let cursor = 10 + Math.floor(seeded(daySeed + member.id + day) * 2);
                for (let i = 0; i < count; i++) {
                    const duration = 1 + Math.floor(seeded(daySeed + member.id * 5 + day * 13 + i) * 3) * 0.5 + (i % 2) * 0.5;
                    if (cursor + duration > 18) {
                        break;
                    }
                    const start = new Date(weekStart.getFullYear(), weekStart.getMonth(), weekStart.getDate() + day);
                    start.setHours(Math.floor(cursor), (cursor % 1) * 60, 0, 0);
                    const pool = subjects[member.teamId];
                    data.push({
                        Id: id++,
                        Subject: pool[(member.id + day + i) % pool.length],
                        StartTime: start,
                        EndTime: new Date(start.getTime() + duration * 3600000),
                        Revenue: Math.round(duration * hourlyRate[member.teamId]),
                        MemberId: member.id
                    });
                    cursor += duration + 0.5 + Math.floor(seeded(daySeed + i + day) * 2) * 0.5;
                }
            }
        });
        return data;
    };
    /* Appointments are generated between 8 AM and 6 PM, so a working day has 10 hours of capacity. */
    const OFFICE_START_HOUR = 8;
    const OFFICE_END_HOUR = 18;
    const dayHours = OFFICE_END_HOUR - OFFICE_START_HOUR;
    /* Calculates the KPIs of a summary cell from the events inside its time range and resource scope. */
    const calculate = function (args) {
        const rangeStart = args.startTime.getTime();
        const rangeEnd = args.endTime.getTime();
        let hours = 0;
        let revenue = 0;
        const list = args.eventData || [];
        list.forEach(function (item) {
            const start = new Date(item.StartTime).getTime();
            const end = new Date(item.EndTime).getTime();
            const overlap = Math.max(0, Math.min(end, rangeEnd) - Math.max(start, rangeStart)) / 3600000;
            hours += overlap;
            revenue += (overlap / ((end - start) / 3600000)) * (Number(item.Revenue) || 0);
        });
        /* Capacity: working hours of the cell range multiplied by the members covered by the cell. */
        const rangeHours = (rangeEnd - rangeStart) / 3600000;
        const days = args.shownDates ? args.shownDates.length : 1;
        const resource = args.resourceData;
        const headcount = resource ? 1 : members.length;
        const capacity = (rangeHours > dayHours ? days * dayHours : rangeHours * days) * headcount;
        return {
            count: list.length, hours: Math.round(hours * 10) / 10, revenue: Math.round(revenue * 100) / 100,
            capacity: capacity, utilization: capacity > 0 ? Math.min(100, Math.round((hours / capacity) * 100)) : 0
        };
    };

    /*
    * Ensures that an event remains within the visible working hours
    * and does not continue into another day.
    */
    const isWithinSchedulerHours = function (eventData) {
        if (!eventData || !eventData.StartTime || !eventData.EndTime) {
            return false;
        }

        const start = new Date(eventData.StartTime);
        const end = new Date(eventData.EndTime);

        if (
            isNaN(start.getTime()) ||
            isNaN(end.getTime()) ||
            end <= start ||
            eventData.IsAllDay
        ) {
            return false;
        }

        const isSameDate =
            start.getFullYear() === end.getFullYear() &&
            start.getMonth() === end.getMonth() &&
            start.getDate() === end.getDate();

        if (!isSameDate) {
            return false;
        }

        const startBoundary = new Date(start.getFullYear(), start.getMonth(), start.getDate(), OFFICE_START_HOUR, 0, 0, 0);
        const endBoundary = new Date(start.getFullYear(), start.getMonth(), start.getDate(), OFFICE_END_HOUR, 0, 0, 0);

        return start >= startBoundary && end <= endBoundary;
    };
    const money = function (value) { return '$' + (value >= 1000 ? (value / 1000).toFixed(1) + 'k' : String(value)); };
    const level = function (percent) { return percent >= 70 ? 'high' : percent >= 35 ? 'medium' : percent > 0 ? 'low' : 'none'; };

    const resources = [
        {
            field: 'MemberId', title: 'Member', name: 'Members', allowMultiple: false,
            dataSource: members, textField: 'text', idField: 'id', colorField: 'color'
        }
    ];

    export default {
        components: {
            'ejs-schedule': ScheduleComponent,
            'e-views': ViewsDirective,
            'e-view': ViewDirective,
            'ejs-dialog': DialogComponent
        },
        provide: {
            schedule: [Day, TimelineViews, Month, Resize, DragAndDrop, Summary]
        },
        data: function () {
            const summaryRow = {
                enable: true, cellUnit: 'Week', template: 'summaryRowTemplate',
                labelTemplate: 'summaryRowLabelTemplate', totalTemplate: 'summaryTotalTemplate'
            };
            return {
                selectedDate: new Date(),
                timeScale: { enable: true, interval: 120, slotCount: 1 },
                dayTimeScale: { enable: true, interval: 60, slotCount: 2 },
                weekTimeScale: { enable: true, interval: 120, slotCount: 4 },
                resources: resources,
                resourceGroup: { resources: ['Members'] },
                eventSettings: { dataSource: buildAppointments() },
                summaryColumn: { enable: true, template: 'summaryColumnTemplate', labelTemplate: 'summaryColumnLabelTemplate' },
                daySummaryRow: summaryRow,
                daySummaryColumn: { enable: true, cellUnit: 'MajorSlot', template: 'summaryColumnTemplate', labelTemplate: 'summaryColumnLabelTemplate' },
                timelineSummaryRow: { enable: true, cellUnit: 'Hour', template: 'summaryRowTemplate', labelTemplate: 'summaryRowLabelTemplate', totalTemplate: 'summaryTotalTemplate' },
                monthSummaryRow: { enable: true, template: 'summaryMonthRowTemplate', totalTemplate: 'summaryMonthTotalTemplate' },
                hoursDialogButtons: [
                    {
                        click: () => { this.$refs.hoursDialogObj.ej2Instances.hide(); },
                        buttonModel: { content: 'OK', isPrimary: true }
                    }
                ]
            };
        },
        created: function () {
            this.needsRefresh = true;
        },
        methods: {
            calc: calculate,
            level: level,
            money: money,
            isCompact: function () {
                const scheduleRef = this.$refs.ScheduleObj;
                return !!scheduleRef && scheduleRef.ej2Instances.currentView === 'Day';
            },
            initialOf: function (data) {
                return String(data.resourceData[data.resource.textField]).charAt(0);
            },
            resourceName: function (data) {
                return String(data.resourceData[data.resource.textField]);
            },
            showHoursDialog: function () {
                const dialog = this.$refs.hoursDialogObj.ej2Instances;
                if (!dialog.visible) {
                    dialog.show();
                }
            },
            onPopupOpen: function (args) {
                /* Custom editor field: the Revenue of the appointment is edited along with the other event fields. */
                if (args.type !== 'Editor' || args.element.querySelector('.e-revenue-container')) { return; }
                const row = createElement('div', { className: 'custom-field-row e-revenue-container' });
                const formElement = args.element.querySelector('.e-schedule-form');
                formElement.firstChild.insertBefore(row, args.element.querySelector('.e-title-location-row').nextSibling);
                const container = createElement('div', { className: 'custom-field-container' });
                const input = createElement('input', { className: 'e-field', attrs: { name: 'Revenue' } });
                container.appendChild(input);
                row.appendChild(container);
                new NumericTextBox({
                    value: args.data && args.data.Revenue ? Number(args.data.Revenue) : 0,
                    min: 0, format: 'c0', floatLabelType: 'Always', placeholder: 'Revenue'
                }).appendTo(input);
                input.setAttribute('name', 'Revenue');
            },
            onActionBegin: function (args) {
                if (args.requestType !== 'eventCreate' && args.requestType !== 'eventChange') {
                    return;
                }
                const changedEvents = Array.isArray(args.data) ? args.data : [args.data];
                for (let index = 0; index < changedEvents.length; index++) {
                    if (!isWithinSchedulerHours(changedEvents[index])) {
                        args.cancel = true;
                        this.showHoursDialog();
                        return;
                    }
                }
            },
            onDataBound: function () {
                /* refreshEvents triggers dataBound again, so it is called once per render (initial and after navigation). */
                if (this.needsRefresh) {
                    this.needsRefresh = false;
                    this.$refs.ScheduleObj.ej2Instances.refreshEvents();
                }
            },
            onActionComplete: function (args) {
                /* Re-arm the single refresh so the summary is recalculated after a view switch or date navigation. */
                if (args.requestType === 'viewNavigate' || args.requestType === 'dateNavigate') {
                    this.needsRefresh = true;
                }
            }
        }
    };
</script>
