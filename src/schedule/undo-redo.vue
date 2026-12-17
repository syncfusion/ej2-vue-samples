<template>
    <div class="schedule-vue-sample">
        <div id='scheduleUndoRedo' class="col-lg-12 control-section">
            <div class="content-wrapper undo-redo-sample-wrapper">
                <div class="undo-redo-toolbar-container">
                    <div class="undo-redo-action-group">
                        <button id="undoBtn" class="e-btn undo-redo-btn" title="Revert last action (Ctrl+Z)" :disabled="undoCount === 0" @click="onUndo">
                            <span class="e-btn-icon e-icons e-undo"></span>
                            <span class="e-tbar-btn-text">Undo</span>
                            <span id="undoCount">{{ undoCount }}</span>
                        </button>
                        <button id="redoBtn" class="e-btn undo-redo-btn" title="Re-apply reverted action (Ctrl+Y)" :disabled="redoCount === 0" @click="onRedo">
                            <span class="e-btn-icon e-icons e-redo"></span>
                            <span class="e-tbar-btn-text">Redo</span>
                            <span id="redoCount">{{ redoCount }}</span>
                        </button>
                        <div class="undo-redo-separator"></div>
                        <button id="clearBtn" class="e-btn e-flat undo-redo-btn" title="Clear all history" :disabled="undoCount === 0 && redoCount === 0" @click="onClear">
                            <span class="e-btn-icon e-icons e-trash"></span>
                            <span class="e-tbar-btn-text">Clear History</span>
                        </button>
                    </div>
                </div>
                <ejs-schedule id="Schedule" ref="ScheduleObj" width="100%" height="650px" :selectedDate="selectedDate"
                    currentView="Week" :views="views" :undoRedoSettings="undoRedoSettings" :eventSettings="eventSettings"
                    :eventRendered="onEventRendered" :actionComplete="onActionComplete"></ejs-schedule>
            </div>
        </div>

        <div id="action-description">
            <p>
                This demo showcases the <strong>Undo and Redo</strong> capability of the Scheduler component in a Team Task Planning scenario. Users can effortlessly revert and re-apply event creations, updates, deletions, drag-and-drop movements, and duration resizes.
            </p>
        </div>

        <div id="description">
        <p>
            The <strong>Undo / Redo</strong> feature enables complete tracking of user modifications in the Scheduler. Once the <code>UndoRedo</code> module is injected, all add, edit, delete, drag, and resize actions are automatically recorded and can be reverted or restored as needed.
        </p>
        <p>
            In this demo, a compact right-aligned toolbar provides immediate control and visibility over action history:
        </p>
        <ul>
            <li>
                <strong>Undo:</strong> Reverts the last add, edit, delete, drag, or resize operation, or can be triggered using the standard Undo keyboard shortcut
                (<code>Ctrl + Z</code> on Windows/Linux, <code>⌘ + Z</code> on macOS).
            </li>
            <li>
                <strong>Redo:</strong> Re-applies the most recently reverted action, or can be triggered using the standard Redo keyboard shortcut
                (<code>Ctrl + Y</code> or <code>Ctrl + Shift + Z</code> on Windows/Linux,
                <code>⌘ + Shift + Z</code> on macOS).
            </li>
            <li>
                <strong>Clear History:</strong> Clears both undo and redo stacks, removing all recorded action history.
            </li>
        </ul>
        <p>
            <strong>Module Injection</strong>
        </p>
        <p>
            To enable undo and redo support, import the <code>UndoRedo</code> module from <code>@syncfusion/ej2-schedule</code> and inject it using <code>Schedule.Inject(UndoRedo)</code>.
        </p>
            <p>Looking for the full Vue Scheduler component overview, features, pricing, and documentation? Visit our <a href="https://www.syncfusion.com/scheduler-sdk/vue-scheduler" target="_blank">Vue Scheduler</a> page.</p>
        </div>
    </div>
</template>
<script>
    import { extend } from '@syncfusion/ej2-base';
    import { ScheduleComponent, Day, Week, TimelineViews, TimelineMonth, Resize, DragAndDrop, UndoRedo } from "@syncfusion/ej2-vue-schedule";

    function getWeekMonday() {
        const today = new Date();
        const day = today.getDay();
        const monday = new Date(today);
        monday.setDate(today.getDate() + (day === 0 ? -6 : 1 - day));
        monday.setHours(0, 0, 0, 0);
        return monday;
    }
    const baseDate = getWeekMonday();
    function getDate(dayOffset, hour, minute) {
        const date = new Date(baseDate);
        date.setDate(baseDate.getDate() + dayOffset);
        date.setHours(hour, minute, 0, 0);
        return date;
    }

    const teamTaskData = [
        { Id: 1, Subject: 'Sprint Planning Meeting', StartTime: getDate(0, 9, 0), EndTime: getDate(0, 10, 30), CategoryColor: '#1aaa55', Description: 'Plan sprint backlog and assign sprint goals to the dev team.' },
        { Id: 2, Subject: 'Architecture & Code Review', StartTime: getDate(0, 11, 30), EndTime: getDate(0, 13, 0), CategoryColor: '#357cd2', Description: 'Review pull requests and discuss module decoupling strategy.' },
        { Id: 3, Subject: 'Customer Discussion - Enterprise Sync', StartTime: getDate(1, 10, 0), EndTime: getDate(1, 11, 30), CategoryColor: '#7fa900', Description: 'Present upcoming calendar synchronization milestones.' },
        { Id: 4, Subject: 'Release Validation & Testing', StartTime: getDate(1, 13, 30), EndTime: getDate(1, 15, 0), CategoryColor: '#ea7a57', Description: 'Validate release candidate build against regression suites.' },
        { Id: 5, Subject: 'UI/UX Design Alignment', StartTime: getDate(2, 9, 30), EndTime: getDate(2, 11, 0), CategoryColor: '#00bdae', Description: 'Align on toolbar styling and history manager feedback.' },
        { Id: 6, Subject: 'Tech Stack Synchronization', StartTime: getDate(2, 11, 30), EndTime: getDate(2, 13, 0), CategoryColor: '#f57f17', Description: 'Review dependency updates and pipeline optimizations.' },
        { Id: 7, Subject: 'Database Migration Strategy', StartTime: getDate(4, 10, 0), EndTime: getDate(4, 12, 0), CategoryColor: '#8e24aa', Description: 'Review schema migration scripts for customer deployment.' },
        { Id: 8, Subject: 'Product Roadmap Discussion', StartTime: getDate(5, 11, 0), EndTime: getDate(5, 12, 30), CategoryColor: '#357cd2', Description: 'Review upcoming quarterly goals and deliverables.' }
    ];

    export default {
        components: {
            'ejs-schedule': ScheduleComponent
        },
        data: function () {
            return {
                eventSettings: { dataSource: extend([], teamTaskData, null, true) },
                selectedDate: baseDate,
                views: ['Day', 'Week', 'TimelineWeek', 'TimelineMonth'],
                undoRedoSettings: { enable: true, historyLimit: 50 },
                undoCount: 0,
                redoCount: 0
            }
        },
        provide: {
            schedule: [Day, Week, TimelineViews, TimelineMonth, Resize, DragAndDrop, UndoRedo]
        },
        methods: {
            updateToolbarState: function () {
                const scheduleObj = this.$refs.ScheduleObj;
                if (!scheduleObj) {
                    return;
                }
                const history = scheduleObj.getUndoRedoHistory ? scheduleObj.getUndoRedoHistory() : null;
                this.undoCount = history && history.undoStack ? history.undoStack.length : 0;
                this.redoCount = history && history.redoStack ? history.redoStack.length : 0;
            },
            onEventRendered: function (args) {
                if (args.data && args.data.CategoryColor) {
                    args.element.style.backgroundColor = args.data.CategoryColor;
                }
            },
            onActionComplete: function (args) {
                if (['eventCreated', 'eventChanged', 'eventRemoved', 'undoAction', 'redoAction'].indexOf(args.requestType) > -1) {
                    this.updateToolbarState();
                }
            },
            onUndo: function () {
                this.$refs.ScheduleObj.undo();
            },
            onRedo: function () {
                this.$refs.ScheduleObj.redo();
            },
            onClear: function () {
                this.$refs.ScheduleObj.clearUndoRedoHistory();
                this.updateToolbarState();
            }
        }
    }
</script>
<style>
    .undo-redo-toolbar-container {
        display: flex;
        flex-wrap: wrap;
        justify-content: flex-end;
        align-items: center;
        padding: 12px 18px;
        background: #ffffff;
        border: 1px solid #e5e7eb;
        border-radius: 8px;
        box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
        gap: 12px;
    }

    #scheduleUndoRedo .undo-redo-action-group {
        display: flex;
        align-items: center;
        gap: 8px;
    }
    
    #scheduleUndoRedo .e-btn .e-btn-icon{
        padding-right: 3px;
    }
    
    #scheduleUndoRedo .undo-redo-separator {
        width: 1px;
        height: 24px;
        background-color: #e5e7eb;
        margin: 0 6px;
    }

    #scheduleUndoRedo .undo-redo-btn {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        font-weight: 500;
        font-size: 13px;
        padding: 6px 14px;
        transition: all 0.2s ease;
        position: relative;
    }

    #scheduleUndoRedo .undo-redo-btn:disabled {
        cursor: not-allowed;
    }

    #scheduleUndoRedo .undo-redo-sample-wrapper .e-btn.e-flat {
        border-color: #e5e7eb;
    }

    .fluent-dark .undo-redo-toolbar-container,
    .bootstrap5-dark .undo-redo-toolbar-container,
    .bootstrap5\.3-dark .undo-redo-toolbar-container,
    .tailwind-dark .undo-redo-toolbar-container,
    .tailwind3-dark .undo-redo-toolbar-container,
    .material-dark .undo-redo-toolbar-container,
    .material3-dark .undo-redo-toolbar-container,
    .fluent2-dark .undo-redo-toolbar-container {
        background: #1f2937;
        border-color: #374151;
    }

    .highcontrast .undo-redo-toolbar-container,
    .fluent2-highcontrast .undo-redo-toolbar-container {
        background: #000;
        border-color: #fff;
    }

    .fluent-dark #scheduleUndoRedo .undo-redo-separator,
    .bootstrap5-dark #scheduleUndoRedo .undo-redo-separator,
    .bootstrap5\.3-dark #scheduleUndoRedo .undo-redo-separator,
    .tailwind-dark #scheduleUndoRedo .undo-redo-separator,
    .tailwind3-dark #scheduleUndoRedo .undo-redo-separator,
    .material-dark #scheduleUndoRedo .undo-redo-separator,
    .material3-dark #scheduleUndoRedo .undo-redo-separator,
    .fluent2-dark #scheduleUndoRedo .undo-redo-separator {
        background-color: #374151;
    }

    .highcontrast #scheduleUndoRedo .undo-redo-separator,
    .fluent2-highcontrast #scheduleUndoRedo .undo-redo-separator {
        background-color: #fff;
    }

    .fluent-dark #scheduleUndoRedo .undo-redo-sample-wrapper .e-btn.e-flat,
    .bootstrap5-dark #scheduleUndoRedo .undo-redo-sample-wrapper .e-btn.e-flat,
    .bootstrap5\.3-dark #scheduleUndoRedo .undo-redo-sample-wrapper .e-btn.e-flat,
    .tailwind-dark #scheduleUndoRedo .undo-redo-sample-wrapper .e-btn.e-flat,
    .tailwind3-dark #scheduleUndoRedo .undo-redo-sample-wrapper .e-btn.e-flat,
    .material-dark #scheduleUndoRedo .undo-redo-sample-wrapper .e-btn.e-flat,
    .material3-dark #scheduleUndoRedo .undo-redo-sample-wrapper .e-btn.e-flat,
    .fluent2-dark #scheduleUndoRedo .undo-redo-sample-wrapper .e-btn.e-flat {
        border-color: #374151;
    }

    .highcontrast #scheduleUndoRedo .undo-redo-sample-wrapper .e-btn.e-flat,
    .fluent2-highcontrast #scheduleUndoRedo .undo-redo-sample-wrapper .e-btn.e-flat {
        border-color: #fff;
    }
</style>
