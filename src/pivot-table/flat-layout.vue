<template>
  <div>
    <div class="control-section">
      <div class="switch-container">
        <div class="flat-layout-switch">
          <label id="layout-label" class="pivot-switch-label" for="layout-switch">Flat Layout</label>
          <ejs-switch id="layout-switch" :checked="true" :change="onChange" :cssClass="cssClass"></ejs-switch>
        </div>
      </div>
      <div>
        <ejs-pivotview id="pivotview" ref="pivotview" :dataSourceSettings="dataSourceSettings"
          :gridSettings="gridSettings" :flatSettings="flatSettings" :width="width" :height="height" :showFieldList="true"
          :allowExcelExport="allowExcelExport" :allowPdfExport="allowPdfExport" :showToolbar="showToolbar"
          :toolbar="toolbar" :dataBound="dataBound">
        </ejs-pivotview>
      </div>
    </div>

    <div id="action-description">
      <p>This sample showcases the flat layout option of the Pivot Table, which renders the relational source data as a
        raw grid. Each row and column field is displayed as a grid column, and each source record is displayed as a
        grid row, making it easy to browse, sort, and analyze the underlying records.
      </p>
    </div>
    <div id="description">
      <p>The Pivot Table's flat layout displays the fields as plain grid columns instead of aggregating values at
        row and column intersections. All other grid capabilities, such as sorting, filtering, resizing, reordering,
        and exporting, are available, while the Compact layout remains the default layout for the
        Syncfusion<sup>®</sup> Pivot Table.
      </p>
      <p>The <b>Flat Layout</b> can be enabled by injecting the <code>FlatLayout</code> module and setting the
        <code>layout</code> property to <b>Flat</b> within the <code>gridSettings</code>. Using the
        <b>Flat Layout</b> toggle switch, the pivot table layout can be dynamically switched between Compact and Flat
        layouts at runtime. The same change can be made from the <b>Layout</b> option in the toolbar, which also
        lists the Tabular layout.</p>
      <p><b>Note:</b> For summarized, cross-tab analysis of the data, the default layout (i.e., compact view) is
        recommended.
      </p><br />
      <p>
        More information on the Vue Pivot Table can be found in this <a target="_blank"
            href="https://ej2.syncfusion.com/vue/documentation/pivotview/getting-started#adding-pivot-table-component">
            documentation section</a>.
      </p>
    </div>
  </div>
</template>
<script lang="ts">
import { PivotViewComponent, FieldList, Toolbar, PDFExport, ExcelExport, FlatLayout } from "@syncfusion/ej2-vue-pivotview";
import { SwitchComponent } from "@syncfusion/ej2-vue-buttons";
import { Browser, enableRipple } from '@syncfusion/ej2-base';
import { generateFlatData } from "./flat-data";
enableRipple(false);

/* tslint:disable */

export default {
  components: {
    'ejs-pivotview': PivotViewComponent,
    'ejs-switch': SwitchComponent
  },
  data: () => {
    return {
      dataSourceSettings: {
        dataSource: generateFlatData(5000),
        columns: [{ name: 'Year' }, { name: 'Quarter' }],
        rows: [{ name: 'Category', expandAll: true }, { name: 'Product', expandAll: true }, { name: 'Source' }],
        formatSettings: [{ name: 'Amount', format: 'C0' }],
        expandAll: false,
        values: [{ name: 'Units', caption: 'Units Sold' },
        { name: 'Amount', caption: 'Sold Amount' }],
        filters: []
      },
      width: "100%",
      height: 450,
      gridSettings: { columnWidth: Browser.isDevice ? 100 : 120, layout: 'Flat' },
      flatSettings: {
        allowSorting: true,
        enableVirtualization: true,
        aggregates: [{
          columns: [{ field: 'Amount', type: 'Sum', format: 'C0' }]
        }],
        totalsPosition: 'Bottom'
      },
      cssClass: "pivot-layout-switch",
      allowExcelExport: true,
      allowPdfExport: true,
      showToolbar: true,
      toolbar: ["Layout", "Export", "GrandTotal", "FieldList"]
    };
  },
  methods: {
    onChange: function (args: any) {
      let pivotObj = ((this as any).$refs.pivotview).ej2Instances;
      const layout = args.checked ? 'Flat' : 'Compact';
      if (pivotObj.gridSettings.layout === layout) { return; }
      pivotObj.gridSettings.layout = layout;
      pivotObj.refresh();
    },
    dataBound: function () {
      const pivotObj = ((this as any).$refs.pivotview).ej2Instances;
      const layoutSwitch = document.getElementById('layout-switch') as any;
      const instance = layoutSwitch && layoutSwitch.ej2_instances && layoutSwitch.ej2_instances[0];
      if (pivotObj && instance && instance.checked !== (pivotObj.gridSettings.layout === 'Flat')) {
        instance.checked = pivotObj.gridSettings.layout === 'Flat';
      }
    }
  },
  provide: {
    pivotview: [
      FieldList, Toolbar, PDFExport, ExcelExport, FlatLayout
    ]
  }
}
</script>

<style scoped>
/deep/ #pivotview {
  width: 100%;
}

/deep/ .switch-container {
  display: flex;
  gap: 50px;
}

/deep/ .flat-layout-switch {
  display: flex;
  align-items: center;
  margin-bottom: 20px;
}

/deep/ .pivot-layout-switch, #layout-switch {
  margin-left: 10px;
}

/deep/ #layout-label {
  font-size: 20px;
}

/deep/ .pivot-switch-label {
  margin-bottom: 0px;
}
</style>
