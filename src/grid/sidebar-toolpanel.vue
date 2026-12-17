<template>
<div class="col-lg-12 control-section">
    <div id="action-description">
        <p>
            This sample demonstrates the Data Grid sidebar tool panel feature. It provides a collapsible side panel along the right edge of the Data Grid to manage columns, apply filters, edit records, and view a custom summary without leaving the view.
        </p>
    </div>
    <div>
        <ejs-grid id="SidebarToolpanelGrid" :dataSource="data" :height="400" :enableToolPanel="true" :toolPanelSettings="toolPanelSettings" :allowSorting="true" :allowFiltering="true" :filterSettings="filterSettings" :allowGrouping="true" :allowReordering="true" :showColumnChooser="true" :columnChooserSettings="columnChooserSettings" :editSettings="editSettings" :toolbar="toolbar">
            <e-columns>
                <e-column field="OrderID" headerText="Order ID" width="120" :showInColumnChooser="false" textAlign="Right" editType="numericedit" :isPrimaryKey="true" :validationRules="requiredRule"></e-column>
                <e-column field="CustomerName" headerText="Customer" width="150" :validationRules="requiredRule"></e-column>
                <e-column field="Region" headerText="Region" width="150" editType="dropdownedit" :validationRules="requiredRule"></e-column>
                <e-column field="Category" headerText="Category" width="160" editType="dropdownedit" :validationRules="requiredRule"></e-column>
                <e-column field="OrderDate" headerText="Order Date" width="150" type="date" format="yMd" textAlign="Right" editType="datepickeredit"></e-column>
                <e-column field="Quantity" headerText="Quantity" width="110" textAlign="Right" editType="numericedit" :validationRules="quantityRules"></e-column>
                <e-column field="Amount" headerText="Amount" width="130" format="C2" textAlign="Right" editType="numericedit" :validationRules="amountRules"></e-column>
                <e-column field="Status" headerText="Status" width="130" editType="dropdownedit"></e-column>
                <e-column field="PaymentMethod" headerText="Payment Method" width="150" editType="dropdownedit"></e-column>
            </e-columns>
        </ejs-grid>
    </div>

    <div id="description">
        <p>
            The Data Grid includes a built-in Sidebar Tool Panel for configuring and interacting with Data Grid records directly from a side panel. To enable it, set the
            <code><a target="_blank" class="code" href="https://ej2.syncfusion.com/vue/documentation/api/grid/#enabletoolpanel">enableToolPanel</a></code>
            property to <code>true</code>, and define the available panels using the
            <code><a target="_blank" class="code" href="https://ej2.syncfusion.com/vue/documentation/api/grid/#toolpanelsettings">toolPanelSettings</a></code>
            property.
        </p>
        <p>
            This demo showcases the built-in <code>Columns</code>, <code>Filters</code>, and <code>Edit</code> panels alongside a custom <code>Summary</code> panel rendered through a template callback.
        </p>
        <p style="font-weight: 500"><strong>Injecting Module:</strong></p>
        <p>
            Data Grid component features are segregated into individual feature-wise modules. To enable the Sidebar Tool Panel, inject the <code>SideBar</code> module into the Data Grid component.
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
import { GridComponent, ColumnDirective, ColumnsDirective, Sort, Filter, Group, Reorder, Edit, Aggregate, Toolbar, ColumnChooser, SideBar } from "@syncfusion/ej2-vue-grids";
import { salesOrderData, salesOrderRegions, SalesOrder } from "./data-source";

const data: SalesOrder[] = salesOrderData.map((order: SalesOrder) => ({ ...order }));

const summaryTemplate = (): string => {
  const revenue: number = data.reduce((sum: number, order: SalesOrder) => sum + order.Amount, 0);
  const rows: string = salesOrderRegions.map((region: string) => {
    const total: number = data.filter((order: SalesOrder) => order.Region === region)
      .reduce((sum: number, order: SalesOrder) => sum + order.Amount, 0);
    return '<li><span>' + region + '</span><b>$' + total.toFixed(2) + '</b></li>';
  }).join('');
  return '<div class="toolpanel-summary">' +
    '<h4>Sales summary</h4>' +
    '<div class="summary-card"><span>Total orders</span><b>' + data.length + '</b></div>' +
    '<div class="summary-card"><span>Total revenue</span><b>$' + revenue.toFixed(2) + '</b></div>' +
    '<h4>Revenue by region</h4>' +
    '<ul>' + rows + '</ul></div>';
};

export default {
  components: {
    'ejs-grid': GridComponent,
    'e-column': ColumnDirective,
    'e-columns': ColumnsDirective
  },
  data: () => {
    return {
      data: data,
      filterSettings: { type: 'CheckBox' },
      editSettings: { allowAdding: true, allowEditing: true, allowDeleting: true, mode: 'Normal' },
      toolbar: ['Add', 'Edit', 'Delete', 'Update', 'Cancel', 'ColumnChooser'],
      columnChooserSettings: { mode: 'Immediate', allowReordering: true },
      requiredRule: { required: true },
      amountRules: { required: true, min: 0 },
      quantityRules: { required: true, min: 1 },
      toolPanelSettings: {
        position: 'Right',
        width: 300,
        toolPanels: [
          'Columns', 'Filters', 'Edit',
          { id: 'summary', type: 'Custom', headerText: 'Summary', tooltip: 'Sales summary', template: summaryTemplate }
        ]
      }
    };
  },
  provide: {
    grid: [Sort, Filter, Group, Reorder, Edit, Aggregate, Toolbar, ColumnChooser, SideBar]
  }
}
</script>
<style>
#SidebarToolpanelGrid .toolpanel-summary { padding: 16px 20px; line-height: 1.5; }
#SidebarToolpanelGrid .toolpanel-summary h4 { margin: 20px 0 12px; font-size: 14px; font-weight: 600; }
#SidebarToolpanelGrid .toolpanel-summary .summary-card { display: flex; justify-content: space-between; align-items: center; gap: 12px; margin-bottom: 12px; padding: 12px 14px; border-radius: 6px; background: rgba(128, 128, 128, 0.12); }
#SidebarToolpanelGrid .toolpanel-summary ul { list-style: none; margin: 0; padding: 0; }
#SidebarToolpanelGrid .toolpanel-summary li { display: flex; justify-content: space-between; align-items: center; gap: 12px; padding: 10px 4px; border-bottom: 1px solid rgba(128, 128, 128, 0.25); }
#SidebarToolpanelGrid .toolpanel-summary li:last-child { border-bottom: none; }
</style>
