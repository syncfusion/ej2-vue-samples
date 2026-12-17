<template>
    <div class="schedule-vue-sample">
        <div class="col-md-9 control-section">
            <div class="content-wrapper">
                <ejs-schedule id="Schedule" ref="ScheduleObj" cssClass="event-placement" width="100%" height="650px"
                    :selectedDate="selectedDate" :currentView="currentView" :resourceHeaderTemplate="'resourceHeaderTemplate'"
                    :group="group" :eventSettings="eventSettings">
                    <template v-slot:resourceHeaderTemplate="{data}">
                        <div class="template-wrap">
                            <div class="employee-category">
                                <div><img class="employee-image" :src="getImage(data)" :alt="getImage(data)" /></div>
                                <div class="employee-name">{{ getEmployeeName(data) }}</div>
                                <div class="employee-designation">{{ getEmployeeDesignation(data) }}</div>
                            </div>
                        </div>
                    </template>
                    <e-views>
                        <e-view option="TimelineMonth"></e-view>
                        <e-view option="Month"></e-view>
                    </e-views>
                    <e-resources>
                        <e-resource field="OwnerId" title="Owner" name="Owners" :allowMultiple="true"
                            :dataSource="resourceData" textField="text" idField="id" colorField="color">
                        </e-resource>
                    </e-resources>
                </ejs-schedule>
            </div>
        </div>
        <div class="col-lg-3 property-section">
            <div id="property" class="property-panel-table" title="Properties">
                <table id="property" title="Properties" style="width: 100%">
                    <tbody>
                        <tr style="height: 50px">
                            <td style="width: 100%">
                                <ejs-checkbox label="Exact Placement" :checked="true" :change="onPlacementChange"></ejs-checkbox>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
        <div id="action-description">
            <p>
                This sample demonstrates on how the events are rendered at exact time placement in day based slot views.
                With Exact placement, each appointment is drawn from its actual start time to its end time within the day
                cell. With Slot placement, each appointment fills the whole day cell. Use the <b>Exact Placement</b>
                check box in the property panel to switch between the two placements.
            </p>
        </div>
        <div id="description">
            <p>
                The placement is set with the <code>placement</code> option of <code>eventSettings</code>, which accepts
                <code>Exact</code> or <code>Slot</code>. When the check box is selected, its <code>change</code> event
                sets <code>eventSettings.placement</code> to <code>Exact</code>, and when it is cleared, to <code>Slot</code>.
                It then calls <code>dataBind</code> to apply the change.
            </p>
            <p>Looking for a complete overview of the Vue Scheduler component, including its features, documentation, demos, and pricing? Visit the
                <a href="https://www.syncfusion.com/scheduler-sdk/vue-scheduler" target="_blank">Vue Scheduler</a> page.
            </p>
        </div>
    </div>
</template>

<style>
    .e-schedule.event-placement .e-timeline-month-view .e-resource-left-td {
        width: 180px;
    }

    .e-schedule.event-placement .employee-image {
        width: 40px;
        height: 40px;
        float: left;
        border-radius: 50%;
        margin-right: 10px;
    }

    .e-schedule.event-placement .employee-name {
        font-size: 13px;
        font-weight: 500;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
    }

    .e-schedule.event-placement .employee-designation {
        font-size: 12px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
    }
</style>

<script>
    import { CheckBoxComponent } from '@syncfusion/ej2-vue-buttons';
    import {
        ScheduleComponent, ViewDirective, ViewsDirective, ResourceDirective, ResourcesDirective, Month, TimelineMonth,
        Resize, DragAndDrop
    } from '@syncfusion/ej2-vue-schedule';

    export default {
        components: {
            'ejs-schedule': ScheduleComponent,
            'e-view': ViewDirective,
            'e-views': ViewsDirective,
            'e-resource': ResourceDirective,
            'e-resources': ResourcesDirective,
            'ejs-checkbox': CheckBoxComponent
        },
        data: function () {
            const today = new Date();
            const year = today.getFullYear();
            const month = today.getMonth();
            const daysInMonth = new Date(year, month + 1, 0).getDate();
            const resourceData = [
                { text: 'Nancy', id: 1, color: '#df5286', designation: 'Product manager' },
                { text: 'Robert', id: 2, color: '#ea7a57', designation: 'Software engineer' },
                { text: 'Laura', id: 3, color: '#865fcf', designation: 'Designer' },
                { text: 'Margaret', id: 4, color: '#1aaa55', designation: 'Content analyst' },
                { text: 'Alice', id: 5, color: '#5978ee', designation: 'Support engineer' }
            ];
            const subjects = [
                'Client review', 'Design workshop', 'Sprint planning', 'Status call',
                'Demo rehearsal', 'Code review', 'Hiring interview', 'Budget sync',
                'Onboarding', 'Release check', 'Team sync', 'Product walkthrough'
            ];
            const events = [];
            let id = 1;
            const addEvent = function (
                resourceId, subjectIndex, startDay, startHour, startMinute, endDay, endHour, endMinute, isAllDay
            ) {
                events.push({
                    Id: id++,
                    Subject: subjects[subjectIndex % subjects.length],
                    StartTime: new Date(year, month, startDay, isAllDay ? 0 : startHour, isAllDay ? 0 : startMinute),
                    EndTime: new Date(year, month, endDay, isAllDay ? 0 : endHour, isAllDay ? 0 : endMinute),
                    IsAllDay: isAllDay,
                    OwnerId: resourceId
                });
            };

            // Event generation starts here.
            const eventTemplates = [
                [2, 0, 1, 0, true],
                [5, 10, 1, 11, false],
                [8, 9, 2, 13, false],
                [13, 7, 1, 19, false],
                [18, 9, 2, 17, false]
            ];
            const dayJumps = [11, 13, 15];

            resourceData.forEach(function (resource, resourceIndex) {
                eventTemplates.forEach(function (template, index) {
                    let day = template[0] + (resourceIndex * 2);
                    while (day <= daysInMonth) {
                        if (day + template[2] <= daysInMonth) {
                            addEvent(resource.id, day + resourceIndex + index, day, template[1], 0,
                                day + template[2], template[3], 0, template[4]);
                        }
                        day += dayJumps[(day + resourceIndex) % 3];
                    }
                });

                if (resource.id === 2 || resource.id === 4) {
                    const specialDay = 7 + (resourceIndex * 4);
                    if (specialDay + 1 <= daysInMonth) {
                        addEvent(resource.id, specialDay, specialDay, 14, 0, specialDay + 1, 18, 0, false);
                    }
                }

                if (resource.id === 1 || resource.id === 5) {
                    const shortDay = 10 + (resourceIndex * 3);
                    if (shortDay + 2 <= daysInMonth) {
                        addEvent(resource.id, shortDay, shortDay, 8, 30, shortDay + 2, 9, 30, false);
                    }
                }
            });

            const earlyEvents = [
                [3, 2, 9, 4, 17],
                [4, 5, 7, 6, 19],
                [5, 1, 9, 3, 17],
                [3, 6, 7, 8, 19],
                [5, 4, 9, 6, 13],
                [1, 10, 9, 12, 17],
                [3, 15, 7, 16, 19],
                [4, 9, 9, 11, 13]
            ];
            earlyEvents.forEach(function (event, index) {
                addEvent(event[0], index, event[1], event[2], 0, event[3], event[4], 0, false);
            });
            // Event generation ends here.

            return {
                selectedDate: today,
                currentView: 'TimelineMonth',
                group: {
                    resources: ['Owners']
                },
                resourceData: resourceData,
                eventSettings: {
                    dataSource: events,
                    placement: 'Exact',
                    enableTooltip: true
                }
            };
        },
        provide: {
            schedule: [Month, TimelineMonth, Resize, DragAndDrop]
        },
        methods: {
            getImage: function (data) {
                return 'source/schedule/images/' + this.getEmployeeName(data).toLowerCase() + '.png';
            },
            getEmployeeName: function (data) {
                const value = JSON.parse(JSON.stringify(data));
                return value.resourceData ? value.resourceData[value.resource.textField] : value.resourceName;
            },
            getEmployeeDesignation: function (data) {
                const value = JSON.parse(JSON.stringify(data));
                return value.resourceData.designation;
            },
            onPlacementChange: function (args) {
                const scheduleObj = this.$refs.ScheduleObj.ej2Instances;
                scheduleObj.eventSettings.placement = args.checked ? 'Exact' : 'Slot';
                scheduleObj.dataBind();
            }
        }
    };
</script>
