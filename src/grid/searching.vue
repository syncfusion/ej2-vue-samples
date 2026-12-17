<template>
<div class="col-lg-12 control-section">
    <div id="action-description">
        <p>
            This sample demonstrates the Data Grid searching feature with different search modes. Use the dropdown to switch between "Default" and "Immediate" search modes while using the toolbar search box.
        </p>
    </div>
    <div class="search-mode-section">
        <div class="search-mode-wrapper">
            <label class="search-mode-label" for="searchMode">Search Mode:</label>
            <ejs-dropdownlist id="searchMode" width="200px" :dataSource="searchModes" value="Default" :fields="ddlfields"
                :change="onSearchModeChange"></ejs-dropdownlist>
        </div>
    </div>
    <div>
        <ejs-grid ref="grid" :dataSource="data" :allowPaging="true" :pageSettings='pageSettings' :allowSorting='true' :toolbar='toolbar' :allowFiltering='true' :filterSettings='filterSettings'>
            <e-columns>
                <e-column field='CategoryName' headerText='Category Name' width='150'></e-column>
                <e-column field='ProductName' headerText='Product Name' width='150'></e-column>
                <e-column field='QuantityPerUnit' headerText='Quantity per unit' width='180' textAlign='Right'></e-column>
                <e-column field='UnitsInStock' headerText='Units In Stock' width='150' textAlign='Right'></e-column>
            </e-columns>    
        </ejs-grid>
    </div>

     <div id="description">
        <p>The Data Grid has an option to search its content using the <code><a target="_blank" class="code"
        href="https://ej2.syncfusion.com/vue/documentation/api/grid/search/">search
        </a></code> method, with a search key as the parameter. It supports two search modes are:</p>
        <ul>
            <li><strong>Default:</strong> Performs search when the search box loses focus or when you press "Enter".</li>
            <li><strong>Immediate:</strong> Performs search on every keystroke in the toolbar search box with a delay of
                "1500ms".</li>
        </ul>
        <p>In this demo, the Data Grid performs selection immediately or when the "Enter" key is pressed, based on the
        selected mode in the drop-down list.</p>
        <p>
            More information on the searching configuration can be found in this 
            <a target="_blank" href="https://ej2.syncfusion.com/vue/documentation/api/grid/searchSettingsModel/">documentation section</a>.
        </p>
        <p>
            Looking for the full Vue Data Grid component overview, features, pricing, and documentation? Visit our
            <a target="_blank" href="https://www.syncfusion.com/vue-components/vue-data-grid">
                Vue Data Grid component</a> page.
        </p>

    </div>

</div>
</template>
<style scoped>
.search-mode-section {
    padding: 16px 0;
}

.search-mode-wrapper {
    display: flex;
    align-items: center;
    gap: 12px;
}

.search-mode-label {
    font-size: 14px;
    font-weight: 500;
    min-width: fit-content;
}

</style>
<script lang="ts">
import { GridComponent, ColumnsDirective, ColumnDirective, Page, Toolbar, Sort, Filter} from "@syncfusion/ej2-vue-grids";
import { ChangeEventArgs, DropDownListComponent } from "@syncfusion/ej2-vue-dropdowns";
import { categoryData } from "./data-source";

export default {
  components: {
    'ejs-grid': GridComponent,
    'e-column': ColumnDirective,
    'e-columns': ColumnsDirective,
    'ejs-dropdownlist': DropDownListComponent
  },
  data: () => {
    return {
      data: categoryData,
      pageSettings: { pageCount: 5 },
      toolbar: ["Search"],
      filterSettings: { type: 'Excel' },
      searchModes: [
        { Id: 'Default', type: 'Default' },
        { Id: 'Immediate', type: 'Immediate' }
      ],
      ddlfields: { text: 'type', value: 'Id' }
    };
  },
  methods: {
    onSearchModeChange(e: ChangeEventArgs): void {
      const grid = ((this as any).$refs.grid).ej2Instances;
      if (e.value === 'Immediate') {
        grid.searchSettings = {
          ...grid.searchSettings,
          mode: 'Immediate',
          immediateModeDelay: 1500
        };
      } else {
        grid.searchSettings = {
          ...grid.searchSettings,
          mode: 'Default'
        };
      }
    }
  },
  provide: {
      grid: [Page, Toolbar, Sort, Filter]
  }
}
</script>