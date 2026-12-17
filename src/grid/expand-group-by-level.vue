<template>
<div class="col-lg-12 control-section">
    <div id="action-description">
       <p>This sample demonstrates the Data Grid Expand Group by Level feature. It expands grouped records to a specified level, improving data visibility and enabling easier navigation through hierarchical data.</p>
    </div>
    <div>
        <ejs-grid :dataSource="data" :height="400" :allowPaging='true' :pageSettings='pageSettings' :allowSorting='true' :allowFiltering='true' :filterSettings='filterSettings' :allowGrouping='true' :groupSettings='groupSettings'>
            <e-columns>
                <e-column field="accountId" headerText="Account ID" width="150" :isPrimaryKey="true"></e-column>
                <e-column field="fullName" headerText="Full Name" width="180"></e-column>
                <e-column field="state" headerText="State" width="160"></e-column>
                <e-column field="portfolioType" headerText="Portfolio Type" width="160"></e-column>
                <e-column field="balanceUsd" headerText="Balance (USD)" width="150" format="C2" textAlign="Right"></e-column>
                <e-column field="ytdReturnPct" headerText="YTD Return (%)" width="150" format="P2" textAlign="Right"></e-column>
                <e-column field="riskLevel" headerText="Risk Level" width="130"></e-column>
            </e-columns>
        </ejs-grid>
    </div>

     <div id="description">
        <p>The Data Grid groups records by "State" and "PortfolioType" using the <code><a target="_blank" class="code" href="https://ej2.syncfusion.com/vue/documentation/api/grid/groupSettings#columns">groupSettings.columns</a></code> property. In this sample, only the first grouping level is expanded by default through the <code><a target="_blank" class="code" href="https://ej2.syncfusion.com/vue/documentation/api/grid/groupSettings#defaultexpanded">groupSettings.defaultExpanded</a></code> property, while the child groups remain collapsed.</p>
        <p style="font-weight: 500"><strong>Injecting Module:</strong></p>
        <p>
            Features of the Data Grid component are organized into individual, feature-specific modules. To use the grouping functionality, inject the required modules using <code>Grid.Inject(Group)</code>.
        </p>
        <p>
            More information on the grouping feature configuration can be found in this
            <a target="_blank" 
            href="https://ej2.syncfusion.com/vue/documentation/api/grid/groupSettings/">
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
import { GridComponent, ColumnDirective, ColumnsDirective, Page, Group, Sort, Filter } from "@syncfusion/ej2-vue-grids";
import { bankingPortfolioData } from "./data-source";

export default {
  components: {
    'ejs-grid': GridComponent,
    'e-column': ColumnDirective,
    'e-columns': ColumnsDirective
  }, 
  data: () => {
    return {
      data: bankingPortfolioData,
      filterSettings: { type: 'CheckBox' },
      pageSettings: { pageSize: 20 },
      groupSettings: { defaultExpanded: 1, columns: ['state', 'portfolioType'] }
    };
  },
  provide: {
      grid: [Page, Group, Sort, Filter]
  }
}
</script>