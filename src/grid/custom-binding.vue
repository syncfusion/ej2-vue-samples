<template>
<div class="col-lg-12 control-section">
    <div id="action-description">
        <p>
            This sample demonstrates remote custom data binding using <code>AJAX</code>. Paging, sorting, and grouping operations fetch data from an external service, while caching improves performance by storing previously retrieved responses.
        </p>
    </div>
    <div>
        <div id="export-cache-container" style="display: flex; align-items: center; margin-bottom: 7px;">
            <label id="grid-custom1" for="checked" style="font-size: 15px; margin-right: 8px;">
                Enable Cache
            </label>
            <ejs-switch id="checked" v-on:change="onChange"></ejs-switch>
            <label id="grid-custom2" for="cache-limit" style="font-size: 15px; margin: 0 8px 0 20px;">
                Cache Limit
            </label>
            <ejs-numerictextbox id="cache-limit" v-model="cacheLimit" :decimals="0" format="n0" :min="0" :max="20"  style="width: 150px;" @change="onCacheLimitChange"></ejs-numerictextbox>
        </div>
        <ejs-grid :dataSource='data' :allowPaging='true' :pageSettings='pageOptions' :allowSorting='true' :allowGrouping='true' :dataStateChange='dataStateChange'>
            <e-columns>
                <e-column field= "OrderID" headerText="Order ID" width="130" textAlign='Right' :allowGrouping='false' ></e-column>
                <e-column field= "CustomerID" headerText="Customer Name" width="150"></e-column>
                <e-column field= "ShipName" headerText="Ship Name" width="200"></e-column>
                <e-column field= "ShipCity" headerText="Ship City" width="150"></e-column>
            </e-columns>
        </ejs-grid>

    </div>

     <div id="description">
        <p>
            Data Grid can be bound with data from external API.
            In this demo, the external data communication is done using AJAX and the grid is resolved with the response data. 
            When performing grid actions such as paging, sorting and grouping etc. 
            the <code>dataStateChange</code> event will be triggered and we need perform the request and assign the new grid data. 
        </p>
        <p>
            The Data Grid provides an option to reuse previously requested data by enabling the <code>enableCache</code> property.
            The <code>cacheLimit</code> property specifies the maximum number of responses to keep in the cache.
            More information about custom binding with caching can be found in this <a target="_blank" href="https://help.syncfusion.com/grid-sdk/typescript/data-grid/data-binding/remote-data#custom-binding-with-caching">documentation section</a>.
        </p>
        <p>
            In this demo, simply select the paging and click the column header to sort a column, multiple sorting is also enabled.
            To group a specify column, drag and drop the column in the group drop area.
            To enable paging, sorting and grouping, set the <code><a target="_blank" class="code"
            href="https://ej2.syncfusion.com/vue/documentation/api/grid/#allowpaging">
            allowPaging
            </a></code> , <code><a target="_blank" class="code"
            href="https://ej2.syncfusion.com/vue/documentation/api/grid/#allowsorting">
            allowSorting </a></code> and <code><a target="_blank" class="code"
            href="https://ej2.syncfusion.com/vue/documentation/api/grid/#allowgrouping">
            allowGrouping</a></code> as true.
        </p>
        <p style="font-weight: 500"><strong>Injecting Module:</strong></p>
        <p>
            Grid component features are segregated into individual feature-wise modules. To use the paging ,sorting and grouping features,
            inject the <code>Page</code>, <code>Sort</code> and <code>Group</code> respectively into the 
            <code>provide</code> section.
        </p>
        <p>
            Looking for the full Vue Data Grid component overview, features, pricing, and documentation? Visit our
            <a target="_blank" href="https://www.syncfusion.com/vue-components/vue-data-grid">
                Vue Data Grid component</a> page.
        </p>
  
    </div>

</div>
</template>
<script>
import { GridComponent, ColumnDirective, ColumnsDirective, DataStateChangeEventArgs, Sorts, Sort, Group, Page, DataResult } from "@syncfusion/ej2-vue-grids";
import { SwitchComponent } from "@syncfusion/ej2-vue-buttons";
import { NumericTextBoxComponent } from "@syncfusion/ej2-vue-inputs";
import { OrderService } from "./order-service";

export default {
  components: {
    'ejs-grid': GridComponent,
    'e-column': ColumnDirective,
    'e-columns': ColumnsDirective,
    'ejs-switch': SwitchComponent,
    'ejs-numerictextbox': NumericTextBoxComponent
  },
  data() {
    return {
      data: {},
      pageOptions: { pageSize: 10, pageCount: 4 },
      orderService: new OrderService(),
      cacheLimit: 5
    };
  },
  mounted() {
    let state = { skip: 0, take: 10 };
    this.dataStateChange(state);
  },
  methods:{
    dataStateChange: function (state) {
        this.orderService.execute(state).then(( gridData ) => this.data = gridData );
    },
    onChange: function (args) {
        let grid = document.getElementsByClassName('e-grid')[0].ej2_instances[0];
        grid.enableCache = args.checked;
        grid.cacheLimit = this.cacheLimit;
    },
    onCacheLimitChange: function () {
        let grid = document.getElementsByClassName('e-grid')[0].ej2_instances[0];
        grid.cacheLimit = this.cacheLimit;
    }
  },
  provide: {
      grid: [Sort, Group, Page]
  }
}
</script>