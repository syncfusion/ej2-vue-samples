<template>
    <div class="col-lg-12 control-section">
        <div class="flash-cell-live-control">
            <label for="liveUpdateSwitch">Enable Live Updates</label>
            <ejs-switch id="liveUpdateSwitch" :checked="liveUpdatesEnabled" v-on:change="onLiveUpdateChange"></ejs-switch>
        </div>

        <ejs-grid
            ref="grid"
            id="FlashCellLive"
            :dataSource="data"
            :enableHighlightOnDataChange="true"
            :highlightSettings="highlightSettings"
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
            <p>This sample demonstrates automatic cell flashing in the grid, allowing updated values to be identified easily as data changes in real time.</p>
        </div>
        <div id="description">
            <p>
                Flash cell is enabled by setting the <code><a target="_blank" class="code"
                    href="https://ej2.syncfusion.com/vue/documentation/api/grid/#enablehighlightondatachange">enableHighlightOnDataChange</a></code>
                property to <code>true</code>. The highlight animation can be customized using the
                <code><a target="_blank" class="code"
                    href="https://ej2.syncfusion.com/vue/documentation/api/grid/#highlightsettings">highlightSettings</a></code>
                property, which allows you to configure the flash and fade durations applied to highlighted cells.
            </p>

            <p>
                The "Enable Live Updates" switch simulates a real-time data scenario by periodically updating Data Grid values through the
                <code>setCellValue</code> method. As values change, the Data Grid automatically highlights the modified cells, helping users quickly identify and track updates.
            </p>

            <p><strong>Injecting Module:</strong></p>
            <p>
                Features of the Data Grid component are organized into individual, feature-specific modules. To use cell highlighting,
                and paging, inject the required modules by
                <code>Grid.Inject(Highlight, Page)</code>.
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
import { GridComponent, ColumnDirective, ColumnsDirective, Highlight, Page } from '@syncfusion/ej2-vue-grids';
import { SwitchComponent } from '@syncfusion/ej2-vue-buttons';
import { sensorData } from './data-source';

export default {
    components: {
        'ejs-grid': GridComponent,
        'e-column': ColumnDirective,
        'e-columns': ColumnsDirective,
        'ejs-switch': SwitchComponent
    },
    data() {
        return {
            data: sensorData.slice(),
            highlightSettings: {
                flashDuration: 1000,
                fadeDuration: 1500
            },
            pageSettings: { pageSize: 20, pageCount: 7 },
            randomSeed: 2026,
            liveUpdateTimer: null,
            liveUpdatesEnabled: true,
        };
    },
    provide: {
        grid: [Highlight, Page]
    },
    mounted() {
        this.startLiveUpdates();
    },
    beforeUnmount() {
        if (this.liveUpdateTimer) {
            clearInterval(this.liveUpdateTimer);
            this.liveUpdateTimer = null;
        }
    },
    methods: {
        onLiveUpdateChange(args) {
            this.liveUpdatesEnabled = args.checked;
            if (args.checked && !this.liveUpdateTimer) {
                this.startLiveUpdates();
            } else if (!args.checked && this.liveUpdateTimer) {
                clearInterval(this.liveUpdateTimer);
                this.liveUpdateTimer = null;
            }
        },
        startLiveUpdates() {
            this.liveUpdateTimer = setInterval(this.updateRandomCells, 70);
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

            cells.slice(0, 1).forEach((cell) => {
                const record = currentRows[cell.rowIndex];
                const field = cell.field;
                const currentValue = Number(record[field]);
                const direction = this.getRandomIndex(2) === 0 ? -1 : 1;
                let updatedValue;

                if (field === 'Humidity') {
                    updatedValue = Math.max(0, Math.min(100, Math.round(currentValue + (3 * direction))));
                } else if (field === 'SignalStrength') {
                    updatedValue = Math.round(currentValue + (5 * direction));
                } else {
                    const delta = this.getRandomIndex(10) + 1;
                    updatedValue = Math.round(currentValue + (delta * direction));
                }

                grid.setCellValue(record.SensorID, field, updatedValue);
            });
        }
    }
};
</script>

<style scoped>
.flash-cell-live-control {
    display: flex;
    align-items: center;
    gap: 8px;
    margin-bottom: 7px;
}

.flash-cell-live-control label {
    font-size: 15px;
}
</style>
