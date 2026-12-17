<template>
    <div class="col-lg-12 control-section">
        <div id="action-description">
            <p>This sample demonstrates how to maintain selection for specific rows in the grid using checkbox selection. These rows are retained in the selected state and cannot be removed from the current selection.</p>
        </div>
        <div>
            <ejs-grid id="PreventDeselection" ref="grid" :dataSource="data" :height="350" :allowSelection="true"
                :allowFiltering="true" :filterSettings="filterSettings" :allowSorting="true"
                :selectionSettings="selectOptions" :isRowNonDeselectable="isRowNonDeselectable" :dataBound="dataBound">
                <e-columns>
                    <e-column type="checkbox" width="30"></e-column>
                    <e-column field="TicketID" headerText="Ticket ID" textAlign="Right" width="100"
                        :isPrimaryKey="true"></e-column>
                    <e-column field="Title" headerText="Title" width="250"></e-column>
                    <e-column field="Priority" headerText="Priority" width="100"></e-column>
                    <e-column field="Assignee" headerText="Assignee" width="120"></e-column>
                    <e-column field="Category" headerText="Category" width="110"></e-column>
                    <e-column field="Status" headerText="Status" width="120"></e-column>
                    <e-column field="TypeofRequest" headerText="Type of Request" width="180"></e-column>
                </e-columns>
            </ejs-grid>
        </div>

        <div id="description">
            <p>
                This demo uses the <code><a target="_blank" class="code"
                    href="https://ej2.syncfusion.com/vue/documentation/api/grid/#isrownondeselectable">isRowNonDeselectable</a></code> callback to control row deselection. The callback checks each selected row and determines whether deselection is allowed. In this example, rows with an "Urgent" priority remain selected to ensure that priority records are always included.
            </p>
            <p>
                More information on preventing row deselection can be found in this
                <a target="_blank" href="https://ej2.syncfusion.com/vue/documentation/grid/selection/row-selection">
                    documentation section</a>.
            </p>
            <p>
                Looking for the full Vue Data Grid component overview, features, pricing, and documentation? Visit our
                <a target="_blank" href="https://www.syncfusion.com/vue-components/vue-data-grid">
                    Vue Data Grid component</a> page
            </p>
        </div>
    </div>
</template>

<script lang="ts">
import { GridComponent, ColumnDirective, ColumnsDirective } from '@syncfusion/ej2-vue-grids';
import { ticketdata } from './data-source';

export default {
    components: {
        'ejs-grid': GridComponent,
        'e-column': ColumnDirective,
        'e-columns': ColumnsDirective
    },
    data: () => ({
        data: ticketdata,
        selectOptions: { type: 'Multiple' },
        filterSettings: { type: 'Excel' },
        initialSelectionApplied: false
    }),
    methods: {
        dataBound: function (): void {
            if (!(this as any).initialSelectionApplied) {
                const grid = (this as any).$refs.grid.ej2Instances;
                const initialSelectedRows: number[] = [];
                ticketdata.forEach((data: Object, index: number) => {
                    if (this.isRowNonDeselectable(data)) {
                        initialSelectedRows.push(index);
                    }
                });
                grid.selectRows(initialSelectedRows);
                (this as any).initialSelectionApplied = true;
            }
        },
        isRowNonDeselectable: function (data: Object): boolean {
            if ((<{ Priority?: string }>data).Priority === 'Urgent') {
                return true;
            }
            return false;
        }
    }
};
</script>