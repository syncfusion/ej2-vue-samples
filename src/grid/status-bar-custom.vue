<template>
<div id="status-bar-custom">
    <div class="col-lg-12 control-section">
        <div id="action-description">
            <p>This sample demonstrates custom status bar panels. Users can provide their own custom status bar panels to display application-specific information and actions.</p>
        </div>
        <div class="content-wrapper">
            <ejs-grid id="Grid" :dataSource="data" :height="350" :allowFiltering="true" :filterSettings="filterSettings" :allowSorting="true" :allowSelection="true" :selectionSettings="selectionSettings" :enableStatusBar="true" :statusBarSettings="statusBarSettings">
                <e-columns>
                    <e-column type="checkbox" width="50"></e-column>
                    <e-column field="StockId" headerText="Stock ID" :isPrimaryKey="true" width="100"></e-column>
                    <e-column field="Symbol" headerText="Symbol" width="100"></e-column>
                    <e-column field="CompanyName" headerText="Company" width="180"></e-column>
                    <e-column field="Country" headerText="Country" width="120"></e-column>
                    <e-column field="Price" headerText="Price" format="C2" textAlign="Right" width="90"></e-column>
                    <e-column field="Volume" headerText="Volume" format="N0" textAlign="Right" width="100"></e-column>
                </e-columns>
            </ejs-grid>
        </div>
    </div>
    <div class="col-lg-12 property-section">
        <div class="console-header">
            <h3>Console</h3>
            <button id="clear" @click="clearEventLog">Clear</button>
        </div>
        <div class="console-output">
            <div id="EventLog" style="word-break: normal;"></div>
        </div>
    </div>
    <div id="description">
        <p>
            The Status Bar feature supports custom panels configured through <code>statusBarSettings.items</code>. Define each panel's content with a custom template in <code>statusPanelParams</code>.
            In this sample, custom templates display "Total Data Count", "Filtered Records", and a button that logs the currently selected row count.
        </p>
        <p><strong>Injecting Module:</strong></p>
        <p>
            Data Grid features are provided as individual modules. To enable the Status Bar in this Vue sample, include the
            <code>StatusBar</code> module in the grid provider: <code>provide: { grid: [StatusBar] }</code>.
        </p>
        <p>
            More information on the status bar can be found in this
            <a target="_blank" href="https://ej2.syncfusion.com/vue/documentation/grid/status-bar">
                documentation section</a>.
        </p>
        <p>
            Looking for the full Vue Data Grid component overview, features, pricing, and documentation? Visit our
            <a target="_blank" href="https://www.syncfusion.com/vue-components/vue-data-grid">
                Vue Data Grid component</a> page.
        </p>
    </div>
</div>
</template>

<script lang="ts">
import { Button } from "@syncfusion/ej2-buttons";
import { GridComponent, ColumnsDirective, ColumnDirective, Filter, Selection, Sort, StatusBar } from "@syncfusion/ej2-vue-grids";
import { marketStockData } from "./data-source";

interface StatusPanelContext {
    totalCount: number;
    filteredCount: number;
    selectedCount: number;
}

function createStatusPanel(label: string, className: string, count: number): HTMLElement {
    const panel: HTMLDivElement = document.createElement("div");
    panel.className = "market-summary-panel " + className;

    const panelLabel: HTMLSpanElement = document.createElement("span");
    panelLabel.className = "panel-label";
    panelLabel.textContent = label + ":";

    const panelValue: HTMLSpanElement = document.createElement("span");
    panelValue.className = "panel-value";
    panelValue.textContent = count + " Records";

    panel.appendChild(panelLabel);
    panel.appendChild(panelValue);
    return panel;
}

function totalRecordsTemplate(context: StatusPanelContext): HTMLElement {
    return createStatusPanel("Total Data Count", "market-summary", context.totalCount);
}

function filteredRecordsTemplate(context: StatusPanelContext): HTMLElement {
    return createStatusPanel("Filtered Records", "filtered-records", context.filteredCount);
}

function selectedRecordsTemplate(context: StatusPanelContext): HTMLElement {
    const panel: HTMLDivElement = document.createElement("div");
    panel.className = "market-summary-panel selected-records";

    const panelLabel: HTMLSpanElement = document.createElement("span");
    panelLabel.className = "panel-label";
    panelLabel.textContent = "Selected Records:";
    panel.appendChild(panelLabel);

    const buttonElement: HTMLButtonElement = document.createElement("button");
    const selectedRowsButton: Button = new Button({
        content: "Click Me",
        cssClass: "selected-rows-button"
    });
    selectedRowsButton.appendTo(buttonElement);
    buttonElement.onclick = function (): void {
        const message: string = "Selected Row Count: " + context.selectedCount;
        console.log(message);

        const eventLog: HTMLElement | null = document.getElementById("EventLog");
        if (eventLog) {
            const eventMessage: HTMLDivElement = document.createElement("div");
            eventMessage.className = "console-message";
            eventMessage.textContent = message;
            const separator: HTMLHRElement = document.createElement("hr");
            eventLog.insertBefore(eventMessage, eventLog.firstChild);
            eventLog.insertBefore(separator, eventMessage.nextSibling);
        }
    };
    panel.appendChild(buttonElement);
    return panel;
}

export default {
    components: {
        "ejs-grid": GridComponent,
        "e-columns": ColumnsDirective,
        "e-column": ColumnDirective
    },
    data: () => {
        return {
            data: marketStockData,
            filterSettings: { type: "Excel" },
            selectionSettings: { mode: "Row", type: "Multiple" },
            statusBarSettings: {
                items: [
                    {
                        key: "totalCount",
                        type: "Custom",
                        position: "Left",
                        statusPanelParams: { template: totalRecordsTemplate }
                    },
                    {
                        key: "filteredCount",
                        type: "Custom",
                        position: "Right",
                        statusPanelParams: { template: filteredRecordsTemplate }
                    },
                    {
                        key: "selectedCount",
                        type: "Custom",
                        position: "Right",
                        statusPanelParams: { template: selectedRecordsTemplate }
                    }
                ]
            }
        };
    },
    mounted: function (): void {
        const clearButton: Button = new Button();
        clearButton.appendTo("#clear");
    },
    methods: {
        clearEventLog: function (): void {
            const eventLog: HTMLElement | null = document.getElementById("EventLog");
            if (eventLog) {
                eventLog.textContent = "";
            }
        }
    },
    provide: {
        grid: [Filter, Selection, Sort, StatusBar]
    }
};
</script>

<style>
#status-bar-custom .control-section.sb-property-border {
    border-right: none;
}

#status-bar-custom hr {
    margin: 1px 10px 1px 0;
}

#status-bar-custom .property-section {
    border-top: 1px solid #d6d6d6;
    padding: 18px 16px 0;
}

#status-bar-custom .console-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 10px;
}

#status-bar-custom .console-header h3 {
    font-size: 18px;
    font-weight: 600;
    margin: 0;
}

.material3 #status-bar-custom #clear,
.material3-dark #status-bar-custom #clear {
    border: 1px solid #d1d5db;
    box-shadow: none;
}

#status-bar-custom .console-output {
    height: 90px;
    overflow: auto;
    width: 100%;
}

#status-bar-custom #EventLog {
    display: block;
    text-align: left;
    width: 100%;
}

#status-bar-custom .console-message {
    display: block;
}

#status-bar-custom .market-summary-panel {
    display: flex;
    align-items: center;
    gap: 4px;
    padding: 0 8px;
}

#status-bar-custom .panel-label {
    font-weight: 600;
}

#status-bar-custom .market-summary {
    color: #2563eb;
}

#status-bar-custom .filtered-records {
    color: #16a34a;
}

#status-bar-custom .selected-records {
    color: #dc2626;
    flex-wrap: nowrap;
    white-space: nowrap;
}

#status-bar-custom .selected-records .selected-rows-button {
    box-sizing: border-box;
    flex: 0 0 auto;
    height: 26px;
    margin-left: 8px;
    padding: 0px 12px;
    width: 82px;
    border-radius: 4px;
    box-shadow: none;
}

.material3 #status-bar-custom .selected-rows-button,
.material3-dark #status-bar-custom .selected-rows-button {
    border: 1px solid #d1d5db;
}

#status-bar-custom .filtered-records .panel-value,
#status-bar-custom .market-summary .panel-value {
    font-weight: 500;
}
</style>
