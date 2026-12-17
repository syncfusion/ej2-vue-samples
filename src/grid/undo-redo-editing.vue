<template>
<div class="col-lg-12 control-section">
    <div id="action-description">
        <p>This sample demonstrates the Data Grid Undo and Redo Editing feature. It enables efficient data editing by allowing users to undo or redo edit, add, and delete operations, helping maintain data accuracy and consistency.</p>
    </div>
    <ejs-grid ref='grid' id='GridUndoRedoEditing' :dataSource="data" :allowPaging='true' :allowSorting='true' :allowFiltering='true' :filterSettings='filterSettings' :editSettings='editSettings' :toolbar='toolbar' >
        <e-columns>
          <e-column field="ShipmentID" headerText="Shipment ID" width="130" :isPrimaryKey="true" :validationRules="{ required: true }"></e-column>
          <e-column field="ItemDescription" headerText="Item" width="120"></e-column>
          <e-column field="Quantity" headerText="Quantity" width="110" editType="numericedit" textAlign="Right" :validationRules="{ required: true, min: 1 }"></e-column>
          <e-column field="Date" headerText="Shipped Date" width="130" type="date" editType="datepickeredit" format="yMd" textAlign="Right"></e-column>
          <e-column field="Status" headerText="Status" width="120"></e-column>
          <e-column field="WarehouseLocation" headerText="Location" width="140"></e-column>
        </e-columns>
    </ejs-grid>

     <div id="description">
        <p>
          The Data Grid keeps a history of edit operations so that changes can be reverted or reapplied. To enable it, set the
          <code><a target="_blank" class="code" href="https://ej2.syncfusion.com/vue/documentation/api/grid/editSettings/#enableundoredo">editSettings.enableUndoRedo</a></code>
          property to <code>true</code> and add the <code>Undo</code> and <code>Redo</code> items to the
          <code><a target="_blank" class="code" href="https://ej2.syncfusion.com/vue/documentation/api/grid/#toolbar">toolbar</a></code>.
          Every cell change, added record and deleted record can then be undone and redone.
      </p>
      <p>The following keyboard shortcuts are supported:</p>
      <ul>
          <li><code>Ctrl + Z</code> - undo the last edit action.</li>
          <li><code>Ctrl + Y</code> - redo the last undone edit action.</li>
      </ul>
      <br>
        <p><strong>Injecting Module:</strong></p>
        <p>
            Features of the Data Grid component are organized into individual, feature-specific modules. To use the editing and
            toolbar functionality, inject the required modules using <code>Grid.Inject(Edit, Toolbar)</code>.
        </p>
        <p>
        More information on the undo and redo feature configuration can be found in this
        <a target="_blank" href="https://ej2.syncfusion.com/vue/documentation/grid/editing">documentation section</a>.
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
import { GridComponent, ColumnDirective, ColumnsDirective, Toolbar, Edit, Page, Sort, Filter } from "@syncfusion/ej2-vue-grids";
import { shipmentDetails } from "./data-source";
export default {
  components: {
    'ejs-grid': GridComponent,
    'e-column': ColumnDirective,
    'e-columns': ColumnsDirective
  },  
  data() {
    return {
      data: shipmentDetails ,
      filterSettings: { type: 'CheckBox' },
      editSettings: { allowEditing: true, allowAdding: true, allowDeleting: true, mode: 'Cell', enableUndoRedo: true },
      toolbar: ['Add', 'Delete', 'Update', 'Cancel', 'Undo', 'Redo'],
    };
  },
  provide: {
      grid: [Toolbar, Edit, Page, Sort, Filter]
  }
}
</script>