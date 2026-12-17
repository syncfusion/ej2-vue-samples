<template>
    <div class="col-lg-12 control-section">
        <div class="content-wrapper">
            <ejs-grid id="Grid" :dataSource="data" :allowSorting="true" :allowFiltering="true"
                :filterSettings="filterSettings" :allowQueryFilter="true" :allowAdvancedFiltering="true" height="400">
                <e-columns>
                    <e-column field="OrderID" headerText="Order ID" width="100" :isPrimaryKey="true"
                        textAlign="Right"></e-column>
                    <e-column field="CustomerName" headerText="Customer Name" width="130"></e-column>
                    <e-column field="Product" headerText="Product" width="115"></e-column>
                    <e-column field="Status" headerText="Status" width="100"></e-column>
                    <e-column field="OrderDate" headerText="Order Date" width="100" format="yMd"
                        textAlign="Right"></e-column>
                    <e-column field="Amount" headerText="Amount" width="125" format="C2"
                        textAlign="Right"></e-column>
                </e-columns>
            </ejs-grid>
        </div>

        <div id="action-description">
            <p>
                This sample demonstrates the inline query filter feature in the grid. Use query expressions to refine the displayed data and efficiently locate information that matches specific criteria.
            </p>
        </div>

        <div id="description">
            <p>
                The inline query feature supports filtering records by defining conditions using column fields, operators, and
                values. Multiple conditions can be combined with <code>AND</code> or <code>OR</code> and executed by pressing "Enter" or
                selecting "Apply". Suggestions are provided for column fields and operators, and the "Builder" button opens a visual editor for
                creating query conditions.
            </p>
            <p style="font-weight: 500"><strong>Injecting Module:</strong></p>
            <p>
                Data Grid features are organized as individual modules. The <code>QueryFilter</code> module enables the query row,
                while the <code>AdvancedFilter</code> module provides the "Builder" button. Both modules are injected into
                the Data Grid component in this sample.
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
import {
    GridComponent,
    ColumnDirective,
    ColumnsDirective,
    Filter,
    Sort,
    Toolbar,
    QueryFilter,
    AdvancedFilter
} from '@syncfusion/ej2-vue-grids';
import { orderRecordsData } from './data-source';

export default {
    components: {
        'ejs-grid': GridComponent,
        'e-column': ColumnDirective,
        'e-columns': ColumnsDirective
    },
    data: () => ({
        data: orderRecordsData,
        filterSettings: { type: 'Excel' }
    }),
    provide: {
        grid: [Filter, Sort, Toolbar, QueryFilter, AdvancedFilter]
    }
};
</script>