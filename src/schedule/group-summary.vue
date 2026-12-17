<template>
    <div class="schedule-vue-sample">
        <div class="col-lg-12 control-section">
            <div class="content-wrapper">
                <div style="padding: 0 0 10px 0">
                    <ejs-checkbox id="collapsed-only" label="Collapsed Only" :checked="false" :change="onCollapsedOnlyChange"></ejs-checkbox>
                </div>
                <ejs-schedule
                    id="Schedule"
                    ref="ScheduleObj"
                    cssClass="group-summary-schedule"
                    width="100%"
                    height="650px"
                    :selectedDate="selectedDate"
                    currentView="TimelineWeek"
                    :firstDayOfWeek="1"
                    startHour="08:00"
                    endHour="18:00"
                    :timeScale="timeScale"
                    :allowDragAndDrop="true"
                    :allowResizing="true"
                    :rowAutoHeight="false"
                    :showQuickInfo="false"
                    :group="group"
                    :resources="resources"
                    :eventSettings="eventSettings"
                    :popupOpen="onPopupOpen"
                    :eventRendered="onEventRendered"
                >
                    <e-views>
                        <e-view
                            option="TimelineDay"
                            displayName="Timeline Day"
                            resourceHeaderTemplate="summaryResourceHeader"
                            :groupSummary="hourGroupSummary"
                        ></e-view>
                        <e-view
                            option="TimelineWeek"
                            displayName="Timeline Week"
                            resourceHeaderTemplate="summaryResourceHeader"
                            :groupSummary="hourGroupSummary"
                        ></e-view>
                        <e-view
                            option="TimelineMonth"
                            displayName="Timeline Month"
                            resourceHeaderTemplate="summaryResourceHeader"
                            :groupSummary="weekGroupSummary"
                        ></e-view>
                    </e-views>

                    <template v-slot:groupSummaryTemplate="{ data }">
                        <div v-if="showSummary(data)" class="gs-cell"
                            :data-department="data.resourceData ? String(data.resourceData.text) : ''"
                            :data-count="data.eventData.length"
                            :data-start="data.startTime.getTime()"
                            :data-end="data.endTime.getTime()"
                            :data-doctors="doctorDetails(data)">
                            <span class="gs-points">{{ data.eventData.length + (data.eventData.length === 1 ? ' Appointment' : ' Appointments') }}</span>
                        </div>
                    </template>

                    <template v-slot:summaryResourceHeader="{ data }">
                        <div class="summary-resource">
                            <span class="summary-avatar" :style="{ background: data.resourceData.color }">{{ resourceName(data).charAt(0) }}</span>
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
                This sample demonstrates the group summary feature of the Scheduler in the Timeline views. Summary cells show the number of appointments for
                each department in each time period. Select the <b>Collapsed Only</b> check box to show the summary only for
                collapsed departments, or clear it to show the summary for all departments. Hover over a summary cell to view
                the department, start time, and appointment count for each doctor.
            </p>
        </div>

        <div id="description">
            <p>
                The <code>Summary</code> module is injected, and the group summary is configured with the
                <code>groupSummary</code> option. The <code>resources</code> option of
                <code>groupSummary</code> sets the resource level to summarize, which is <code>Departments</code> in this
                sample. The <code>cellUnit</code> option sets the period of each summary cell: <code>Hour</code> in the
                Timeline Day and Timeline Week views, and <code>Week</code> in the Timeline Month view.
            </p>
            <p>
                The summary content is defined with the <code>template</code> option. The template receives the resource, time
                range, and appointments of the summary cell, and displays the total number of appointments for the department
                in that period.
            </p>
            <p>
                The template renders only when the <code>mode</code> argument is <code>Refresh</code>. The
                <code>isCollapsed</code> argument is used to show the summary either for all departments or only for collapsed
                departments. When the <code>Collapsed Only</code> check box changes, the <code>refreshSummary</code> method is
                called to update the summary cells immediately.
            </p>
            <p>
                A tooltip is attached to each summary cell. When the tooltip is rendered, it displays the department name, summary
                start time, and the appointment count for each doctor in that department.
            </p>
            <p>Looking for a complete overview of the Vue Scheduler component, including its features, documentation, demos, and pricing? Visit the <a href="https://www.syncfusion.com/scheduler-sdk/vue-scheduler" target="_blank">Vue Scheduler</a> page.</p>
        </div>
    </div>
</template>

<style>
    .group-summary-schedule .gs-tasks { font-weight: 600; }
    .group-summary-schedule .gs-points { font-size: 10px; opacity: 0.8; font-weight: 600; }
    .group-summary-schedule .summary-resource { display: flex; align-items: center; gap: 8px; padding: 0 4px; height: 100%; }
    .group-summary-schedule .summary-avatar { flex: 0 0 auto; width: 28px; height: 28px; border-radius: 50%; color: #fff; font-size: 13px; font-weight: 600; display: flex; align-items: center; justify-content: center; }
    .group-summary-schedule .summary-resource-info { display: flex; flex-direction: column; min-width: 0; line-height: 1.3; }
    .group-summary-schedule .summary-resource-name { font-size: 12px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .group-summary-schedule .summary-resource-role { font-size: 10px; opacity: 0.7; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .gs-tooltip-row { display: flex; justify-content: space-between; width: 160px; padding: 4px 0; border-bottom: 1px solid #d0d0d0; }
    .gs-tooltip-row:last-child { border-bottom: 0; }
    .group-summary-schedule .e-resource-cells.e-parent-node .e-resource-tree-icon { display: inline-block; vertical-align: middle; }
    .group-summary-schedule .e-resource-cells.e-parent-node .e-resource-text { display: inline-block; vertical-align: middle; width: calc(100% - 28px); }
    .group-summary-schedule .e-resource-cells.e-parent-node .summary-resource { height: auto; }
</style>

<script>
    import { createElement } from '@syncfusion/ej2-base';
    import { DropDownList } from '@syncfusion/ej2-dropdowns';
    import { Tooltip } from '@syncfusion/ej2-popups';
    import { ScheduleComponent, ViewsDirective, ViewDirective, TimelineViews, TimelineMonth, Resize, DragAndDrop, Summary } from '@syncfusion/ej2-vue-schedule';
    import { CheckBoxComponent } from '@syncfusion/ej2-vue-buttons';

    const departments = [
        { id: 1, text: 'Cardiology', color: '#357cd2', expanded: true },
        { id: 2, text: 'Neurology', color: '#df5286', expanded: false },
        { id: 3, text: 'Orthopedics', color: '#1aaa55', expanded: true }
    ];
    const doctors = [
        { id: 1, text: 'Doctor John', role: 'Cardiologist', departmentId: 1, color: '#357cd2' },
        { id: 2, text: 'Doctor David', role: 'Cardiologist', departmentId: 1, color: '#5978ee' },
        { id: 3, text: 'Doctor Emma', role: 'Cardiologist', departmentId: 1, color: '#00bdae' },
        { id: 4, text: 'Doctor Sarah', role: 'Neurologist', departmentId: 2, color: '#df5286' },
        { id: 5, text: 'Doctor James', role: 'Neurologist', departmentId: 2, color: '#865fcf' },
        { id: 6, text: 'Doctor Alex', role: 'Neurologist', departmentId: 2, color: '#e56590' },
        { id: 7, text: 'Doctor Wilson', role: 'Orthopedic Surgeon', departmentId: 3, color: '#1aaa55' },
        { id: 8, text: 'Doctor Sophia', role: 'Orthopedic Surgeon', departmentId: 3, color: '#e8a317' },
        { id: 9, text: 'Doctor Noah', role: 'Orthopedic Surgeon', departmentId: 3, color: '#6f42c1' }
    ];
    const workTypes = ['Patient Consultation', 'Procedure'];
    const typeColors = { 'Patient Consultation': '#357cd2', 'Procedure': '#d9534f' };
    /* The week always starts on Monday of the current week, so the sample shows live data for the full week. */
    const today = new Date();
    const weekStart = new Date(today.getFullYear(), today.getMonth(), today.getDate() - ((today.getDay() + 6) % 7));
    const daySeed = weekStart.getFullYear() * 400 + weekStart.getMonth() * 31 + weekStart.getDate();
    const seeded = function (seed) {
        const x = Math.sin(seed) * 10000;
        return x - Math.floor(x);
    };
    /* Consultations and procedures between 9 AM and 5 PM for every doctor, Monday to Sunday. */
    const buildAppointments = function () {
        const data = [];
        let id = 1;
        doctors.forEach(function (doctor) {
            for (let day = 0; day < 7; day++) {
                const weekend = day > 4;
                const count = weekend ? (seeded(daySeed + doctor.id * 7 + day) > 0.6 ? 1 : 0)
                    : 1 + Math.floor(seeded(daySeed + doctor.id * 11 + day * 3) * 3);
                let cursor = 9;
                for (let i = 0; i < count; i++) {
                    const duration = 1 + Math.floor(seeded(daySeed + doctor.id * 5 + day * 13 + i) * 3);
                    if (cursor + duration > 17) { break; }
                    const start = new Date(weekStart.getFullYear(), weekStart.getMonth(), weekStart.getDate() + day, cursor, 0, 0);
                    const type = seeded(daySeed + doctor.id * 3 + day * 5 + i) > 0.75 ? 'Procedure' : 'Patient Consultation';
                    data.push({
                        Id: id++,
                        Subject: type,
                        Type: type,
                        StartTime: start,
                        EndTime: new Date(start.getTime() + duration * 3600000),
                        DoctorId: doctor.id,
                        DepartmentId: doctor.departmentId
                    });
                    cursor += duration + Math.floor(seeded(daySeed + i + day + doctor.id) * 2);
                }
            }
        });
        return data;
    };

    export default {
        components: {
            'ejs-schedule': ScheduleComponent,
            'e-views': ViewsDirective,
            'e-view': ViewDirective,
            'ejs-checkbox': CheckBoxComponent
        },
        provide: {
            schedule: [TimelineViews, TimelineMonth, Resize, DragAndDrop, Summary]
        },
        data: function () {
            return {
                selectedDate: new Date(),
                timeScale: { enable: true, interval: 60, slotCount: 2 },
                group: { resources: ['Departments', 'Doctors'] },
                resources: [
                    {
                        field: 'DepartmentId', title: 'Department', name: 'Departments', allowMultiple: false,
                        dataSource: departments, textField: 'text', idField: 'id', colorField: 'color', expandedField: 'expanded'
                    },
                    {
                        field: 'DoctorId', title: 'Doctor', name: 'Doctors', allowMultiple: false,
                        dataSource: doctors, textField: 'text', idField: 'id', groupIDField: 'departmentId', colorField: 'color'
                    }
                ],
                eventSettings: { dataSource: buildAppointments() },
                hourGroupSummary: { enable: true, resources: ['Departments'], cellUnit: 'Hour', template: 'groupSummaryTemplate' },
                weekGroupSummary: { enable: true, resources: ['Departments'], cellUnit: 'Week', template: 'groupSummaryTemplate' }
            };
        },
        created: function () {
            this.collapsedOnly = false;
        },
        mounted: function () {
            /* Tooltip for the group summary cells. */
            this.tooltip = new Tooltip({
                target: '.gs-cell',
                position: 'TopCenter',
                beforeRender: function (args) {
                    const cell = args.target;
                    const fmt = function (ms) {
                        const date = new Date(Number(ms));
                        const hour = date.getHours() % 12 || 12;
                        return hour + (date.getHours() >= 12 ? 'PM' : 'AM');
                    };
                    const start = fmt(cell.getAttribute('data-start'));
                    const doctorDetails = JSON.parse(cell.getAttribute('data-doctors') || '[]');
                    const doctorsContent = doctorDetails.map(function (doctor) {
                        return '<div class="gs-tooltip-row"><span>' + doctor.name + '</span><b>' +
                            doctor.count + '</b></div>';
                    }).join('');
                    this.content = '<b>' + cell.getAttribute('data-department') + '</b> at ' +
                        start + '<br/>' + doctorsContent;
                }
            }, '#Schedule');
        },
        beforeUnmount: function () {
            if (this.tooltip) {
                this.tooltip.destroy();
            }
        },
        methods: {
            /* Group summary cell: appointments (one patient each) of all doctors in the department for the cell range.
               When "Collapsed Only" is checked, the cell is shown only if args.isCollapsed is true. */
            showSummary: function (args) {
                if (args.mode !== 'Refresh') { return false; }
                if (this.collapsedOnly && !args.isCollapsed) { return false; }
                return !!(args.eventData && args.eventData.length);
            },
            doctorDetails: function (args) {
                const doctorCounts = {};
                args.eventData.forEach(function (appointment) {
                    doctorCounts[appointment.DoctorId] = (doctorCounts[appointment.DoctorId] || 0) + 1;
                });
                const details = [];
                doctors.forEach(function (doctor) {
                    if (doctorCounts[doctor.id]) {
                        details.push({
                            name: doctor.text.replace(/^Doctor\s+/i, ''),
                            count: doctorCounts[doctor.id]
                        });
                    }
                });
                return JSON.stringify(details);
            },
            resourceName: function (data) {
                return String(data.resourceData[data.resource.textField]);
            },
            onCollapsedOnlyChange: function (args) {
                this.collapsedOnly = args.checked;
                this.$refs.ScheduleObj.ej2Instances.refreshSummary();
            },
            onPopupOpen: function (args) {
                if (args.type !== 'Editor' || args.element.querySelector('.e-type-container')) { return; }
                /* Department and Doctor fields are kept as given by the default editor; the Appointment Type field is added after them. */
                const row = createElement('div', { className: 'custom-field-row e-type-container' });
                const resourceRows = args.element.querySelectorAll('.e-resources');
                const anchor = resourceRows.length ? resourceRows[resourceRows.length - 1] : args.element.querySelector('.e-title-location-row');
                anchor.parentNode.insertBefore(row, anchor.nextSibling);
                const typeContainer = createElement('div', { className: 'custom-field-container' });
                const typeInput = createElement('input', { className: 'e-field', attrs: { name: 'Type' } });
                typeContainer.appendChild(typeInput);
                row.appendChild(typeContainer);
                new DropDownList({
                    dataSource: workTypes,
                    value: args.data && args.data.Type ? args.data.Type : workTypes[0],
                    floatLabelType: 'Always', placeholder: 'Appointment Type'
                }).appendTo(typeInput);
                typeInput.setAttribute('name', 'Type');
            },
            onEventRendered: function (args) {
                args.element.style.backgroundColor = typeColors[args.data.Type] || '#357cd2';
            }
        }
    };
</script>
