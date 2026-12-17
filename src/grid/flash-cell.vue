<template>
    <div class="col-lg-12 control-section">
        <div class="flash-cell-buttons">
            <ejs-button cssClass="e-primary" :disabled="isEditing" v-on:click="flashSingleCell">
                Flash Cell (SEN-1002)
            </ejs-button>
            <ejs-button cssClass="e-primary" :disabled="isEditing" v-on:click="flashMultipleRows">
                Flash Rows (SEN-1001 &amp; SEN-1004)
            </ejs-button>
            <ejs-button cssClass="e-primary" :disabled="isEditing" v-on:click="flashMultipleColumns">
                Flash Columns (Voltage &amp; Current)
            </ejs-button>
            <ejs-button cssClass="e-primary" :disabled="isEditing" v-on:click="flashRandomCells">
                Update Random Values
            </ejs-button>
        </div>

        <ejs-grid
            ref="grid"
            id="FlashCell"
            :dataSource="data"
            :enableHighlightOnDataChange="true"
            :highlightSettings="highlightSettings"
            :editSettings="editSettings"
            :toolbar="toolbar"
            :actionBegin="actionBegin"
            :actionComplete="actionComplete"
            :allowPaging="true"
            :pageSettings="pageSettings"
            :clipMode="'EllipsisWithTooltip'"
            height="400"
        >
            <e-columns>
                <e-column field="SensorID" headerText="Sensor ID" width="100" textAlign="Right" :isPrimaryKey="true" :enableHighlightOnDataChange="false" :validationRules="{ required: true }"></e-column>
                <e-column field="Location" headerText="Location" width="110" clipMode="EllipsisWithTooltip"></e-column>
                <e-column field="Temperature" headerText="Temperature (°C)" width="140" textAlign="Right" format="N2" clipMode="EllipsisWithTooltip"></e-column>
                <e-column field="Pressure" headerText="Pressure" width="100" textAlign="Right" format="N2" clipMode="EllipsisWithTooltip"></e-column>
                <e-column field="Humidity" headerText="Humidity (%)" width="100" textAlign="Right" format="N0" clipMode="EllipsisWithTooltip"></e-column>
                <e-column field="Voltage" headerText="Voltage (V)" width="90" textAlign="Right" format="N2" clipMode="EllipsisWithTooltip"></e-column>
                <e-column field="Current" headerText="Current (A)" width="90" textAlign="Right" format="N2" clipMode="EllipsisWithTooltip"></e-column>
                <e-column field="SignalStrength" headerText="Signal Strength" width="120" textAlign="Right" format="N0" clipMode="EllipsisWithTooltip"></e-column>
            </e-columns>
        </ejs-grid>

        <div id="action-description">
            <p>This sample demonstrates the Flash cell feature in the grid, which helps users quickly identify data changes through visual highlighting effects. It supports both automatic flashing for cell value updates and programmatic flashing of specific cells, rows, or columns.</p>
        </div>
        <div id="description">
            <p>
                Flash cell is enabled by setting the <code><a target="_blank" class="code"
                    href="https://ej2.syncfusion.com/vue/documentation/api/grid/#enablehighlightondatachange">enableHighlightOnDataChange</a></code>
                property to <code>true</code>. The flash animation can be customized using the
                <code><a target="_blank" class="code"
                    href="https://ej2.syncfusion.com/vue/documentation/api/grid/#highlightsettings">highlightSettings</a></code>
                property, which allows you to configure the flash and fade durations applied to highlighted cells.
            </p>

            <p>
                The "Flash Cell", "Flash Rows", and
                "Flash Columns" buttons demonstrate programmatic flashing using the
                <code><a target="_blank" class="code"
                    href="https://ej2.syncfusion.com/vue/documentation/api/grid/#flashcells">flashCells</a></code>
                method. These actions can be used to draw attention to specific cells, rows, or columns without modifying the underlying data.
            </p>

            <p>
                The "Update Random Values" button updates multiple values using the
                <code>setCellValue</code> method. When a value changes, the Data Grid automatically highlights the affected cells, making it easy to identify updates and track changing data within the current view. Cell editing is also enabled, allowing users to update values directly in the Data Grid and observe the highlighting behavior.
            </p>

            <p><strong>Injecting Module:</strong></p>
            <p>
                Features of the Data Grid component are organized into individual, feature-specific modules. To enable cell highlighting, editing, paging, and toolbar actions, inject the <code>Highlight</code>, <code>Edit</code>, <code>Page</code>, and <code>Toolbar</code> modules into the Data Grid component.
            </p>

            <p>
                More information on cell highlighting can be found in the
                <a target="_blank"
                    href="https://help.syncfusion.com/grid-sdk/vue/data-grid/highlight-changes">
                    documentation section</a>.
            </p>

            <p>
                Looking for the full Vue Data Grid component overview, features, pricing, and documentation? Visit our
                <a target="_blank"
                    href="https://www.syncfusion.com/vue-components/vue-data-grid">
                    Vue Data Grid component</a> page.
            </p>
        </div>
    </div>
</template>

<script>
import { GridComponent, ColumnDirective, ColumnsDirective, Highlight, Edit, Page, Toolbar } from '@syncfusion/ej2-vue-grids';
import { ButtonComponent } from '@syncfusion/ej2-vue-buttons';
import { sensorData } from './data-source';

export default {
    components: {
        'ejs-grid': GridComponent,
        'e-column': ColumnDirective,
        'e-columns': ColumnsDirective,
        'ejs-button': ButtonComponent
    },
    data() {
        return {
            data: sensorData.slice(),
            highlightSettings: {
                flashDuration: 300,
                fadeDuration: 800
            },
            pageSettings: { pageSize: 20, pageCount: 7 },
            randomSeed: 2026,
            isEditing: false,
            editSettings: { allowEditing: true, allowAdding: true, allowDeleting: true, mode: 'Cell' },
            toolbar: ['Add', 'Delete', 'Update', 'Cancel']
        };
    },
    provide: {
        grid: [Highlight, Edit, Page, Toolbar]
    },
    methods: {
        actionBegin(args) {
            if (args.requestType === 'beginEdit' || args.requestType === 'add') {
                this.isEditing = true;
            }
        },
        actionComplete(args) {
            if (args.requestType === 'save' || args.requestType === 'cancel') {
                this.isEditing = false;
            }
        },
        flashSingleCell() {
            this.$refs.grid.ej2Instances.flashCells({
                rowNodes: [1],
                columns: ['Pressure'],
                highlightSettings: {
                    flashDuration: 400,
                    fadeDuration: 900
                }
            });
        },
        flashMultipleRows() {
            this.$refs.grid.ej2Instances.flashCells({
                rowNodes: [1, 4],
                highlightSettings: {
                    flashDuration: 500,
                    fadeDuration: 1000
                }
            });
        },
        flashMultipleColumns() {
            this.$refs.grid.ej2Instances.flashCells({
                columns: ['Voltage', 'Current'],
                highlightSettings: {
                    flashDuration: 500,
                    fadeDuration: 1000
                }
            });
        },
        getRandomIndex(length) {
            this.randomSeed = (this.randomSeed * 48271) % 2147483647;
            return this.randomSeed % length;
        },
        updateRandomCells() {
            const grid = this.$refs.grid.ej2Instances;

            const numericFields = [
                'Temperature',
                'Pressure',
                'Humidity',
                'Voltage',
                'Current',
                'SignalStrength'
            ];

            const currentRows = grid.currentViewData;

            if (!currentRows.length) {
                return;
            }

            const cells = [];

            for (let rowIndex = 0; rowIndex < currentRows.length; rowIndex++) {
                for (let fieldIndex = 0; fieldIndex < numericFields.length; fieldIndex++) {
                    cells.push({
                        rowIndex,
                        field: numericFields[fieldIndex]
                    });
                }
            }

            for (let index = cells.length - 1; index > 0; index--) {
                const swapIndex = this.getRandomIndex(index + 1);

                const temp = cells[index];
                cells[index] = cells[swapIndex];
                cells[swapIndex] = temp;
            }

            cells.slice(0, 8).forEach((cell) => {
                const record = currentRows[cell.rowIndex];
                const sensorId = record.SensorID;
                const field = cell.field;
                const currentValue = Number(record[field]);
                const direction = this.getRandomIndex(2) === 0 ? -1 : 1;

                let updatedValue;

                if (field === 'Humidity') {
                    updatedValue = Math.max(
                        0,
                        Math.min(
                            100,
                            currentValue + (3 * direction)
                        )
                    );
                } else if (field === 'SignalStrength') {
                    updatedValue = currentValue + (5 * direction);
                } else {
                    const delta = parseFloat(
                        (((this.getRandomIndex(150) + 1) / 100) * direction).toFixed(2)
                    );

                    updatedValue = parseFloat(
                        (currentValue + delta).toFixed(2)
                    );
                }

                grid.setCellValue(sensorId, field, updatedValue);
            });
        },
        flashRandomCells() {
            this.updateRandomCells();
        }
    }
};
</script>

<style scoped>
.flash-cell-buttons {
    display: flex;
    flex-wrap: nowrap;
    gap: 12px;
    margin-bottom: 16px;
}
</style>
