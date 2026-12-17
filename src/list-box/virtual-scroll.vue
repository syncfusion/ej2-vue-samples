<template>
    <div class="control-section">
        <div class="listbox-virtual-content">
            <ejs-listbox :dataSource="records" :fields="fields" :enableVirtualization="true" height="300px"></ejs-listbox>
        </div>
        <div id="action-description">
            <p>This example demonstrates the virtualization support of the ListBox. The ListBox contains a large number of employee records; however, only the items that fit the ListBox height are rendered, and the remaining items are loaded while scrolling.</p>
        </div>
        <div id="description">
            <p>The <code>ListBox</code> component supports virtualization, which improves UI performance for large amounts of data. To enable virtualization, set the <code>enableVirtualization</code> property to true and specify the <code>height</code> property. When virtualization is enabled, the ListBox doesn't render the entire data source on initial rendering. It loads only the number of items that fit the ListBox height, and the remaining items are loaded while scrolling.</p>
            <p>To use the virtualization feature in the ListBox, the <code>VirtualScroll</code> module has to be injected at the application level.</p>
        </div>
    </div>
</template>
<!-- custom code start -->
<style scoped>
    .listbox-virtual-content {
        margin: 0 auto;
        width: 280px;
    }
</style>
<!-- custom code end -->
<script>
import { ListBoxComponent, VirtualScroll } from "@syncfusion/ej2-vue-dropdowns";

const firstNames = [
    'John', 'Emma', 'Michael', 'Sophia', 'Daniel', 'Olivia', 'James', 'Ava',
    'William', 'Isabella', 'Benjamin', 'Mia', 'Lucas', 'Charlotte', 'Henry',
    'Amelia', 'Alexander', 'Harper', 'Ethan', 'Evelyn', 'Noah', 'Abigail',
    'Liam', 'Ella', 'Mason'
];

const lastNames = [
    'Anderson', 'Wilson', 'Brown', 'Davis', 'Miller', 'Moore', 'Taylor',
    'Thomas', 'Jackson', 'White', 'Harris', 'Martin', 'Thompson', 'Garcia',
    'Martinez', 'Robinson', 'Clark', 'Lewis', 'Lee', 'Walker', 'Hall',
    'Allen', 'Young', 'King', 'Scott'
];

// define the array of employee records
const records = [];
for (let i = 1; i <= 150; i++) {
    records.push({
        id: 'emp' + i,
        text: `${firstNames[(i - 1) % firstNames.length]} ${lastNames[Math.floor((i - 1) / firstNames.length) % lastNames.length]}`
    });
}

export default {
    components: {
        'ejs-listbox': ListBoxComponent
    },
    data: function() {
        return {
            // Set the employee records to the dataSource property.
            records: records,
            // Map the appropriate fields to the ListBox.
            fields: { text: 'text', value: 'id' }
        };
    },
    provide: {
        // Injecting VirtualScroll module
        listbox: [VirtualScroll]
    }
}
</script>
