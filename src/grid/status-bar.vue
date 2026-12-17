<template>
<div class="col-lg-12 control-section">
    <div id="action-description">
        <p>This sample demonstrates the Data Grid Status Bar feature. The Status Bar displays live summary information such as total records, filtered records, selected rows, aggregate values, and custom messages, helping users quickly understand the current state of the Data Grid.</p>
    </div>
    <ejs-grid ref="grid" :dataSource="data" :dataBound="dataBound" :pageSettings='pageSettings' :allowFiltering="true" :filterSettings="filterSettings" :allowSorting="true" :allowSelection="true" :clipMode="'EllipsisWithTooltip'" :selectionSettings="selectionSettings" :enableStatusBar="true" :statusBarSettings="statusBarSettings" height="400px">
        <e-columns>
            <e-column type="checkbox" width="50"></e-column>
            <e-column field="BookingID" headerText="Booking ID" width="120" textAlign="Left" :isPrimaryKey="true"></e-column>
            <e-column field="CustomerName" headerText="Customer Name" width="160"></e-column>
            <e-column field="PropertyArea" headerText="Property Area" width="140" clipMode='EllipsisWithTooltip'></e-column>
            <e-column field="BookingDate" headerText="Booking Date" width="140" format="yMd" textAlign="Right"></e-column>
            <e-column field="Location" headerText="Location" width="140"></e-column>
            <e-column field="PaymentAmount" headerText="Payment Amount" width="140" format="C2" textAlign="Right"></e-column>
            <e-column field="PaymentStatus" headerText="Payment Status" width="140"></e-column>
        </e-columns>
    </ejs-grid>

    <div id="description">
        <p>Status Bar information is automatically updated as data is filtered, selected, or modified. Enable the feature using the <code>enableStatusBar</code> property and configure status bar panels through <code>statusBarSettings.items</code>.</p>
        <p><strong>Injecting Module:</strong></p>
        <p>
            Data Grid features are divided into individual modules. To use the Status Bar feature, inject the <code>StatusBar</code> module in the <code>provide</code> section.
        </p>
        <p>More information on the status bar can be found in the <a target="_blank" href="https://ej2.syncfusion.com/vue/documentation/grid/status-bar">documentation section</a>.</p>
        <p>
            Looking for the full Vue Data Grid component overview, features, pricing, and documentation? Visit our
            <a target="_blank" href="https://www.syncfusion.com/vue-components/vue-data-grid">Vue Data Grid component</a> page.
        </p>
    </div>
</div>
</template>

<script lang="ts">
import { GridComponent, ColumnsDirective, ColumnDirective, Filter, Selection, Sort, Page, StatusBar } from "@syncfusion/ej2-vue-grids";
import { bookingData } from "./data-source";

export default {
    components: {
        "ejs-grid": GridComponent,
        "e-columns": ColumnsDirective,
        "e-column": ColumnDirective
    },
    data: () => {
        return {
            data: bookingData,
            filterSettings: {
                type: "Excel",
                columns: [{ field: "PaymentStatus", operator: "equal", value: "Paid" }]
            },
            pageSettings: { pageSize: 50 },
            selectionSettings: { type: "Multiple", mode: "Row" },
            statusBarSettings: {
                items: [
                    { key: "totalRows", type: "TotalRowCount" },
                    { key: "filteredRows", type: "FilteredRowCount", position: "Right" },
                    { key: "selectedCount", type: "SelectedRowCount", position: "Right" }
                ]
            },
            isInitial: true
        };
    },
    methods: {
        dataBound: function () {
            if ((this as any).isInitial) {
                ((this as any).$refs.grid as any).selectRows([0, 2, 5]);
                (this as any).isInitial = false;
            }
        }
    },
    provide: {
        grid: [Filter, Selection, Page, Sort, StatusBar]
    }
};
</script>