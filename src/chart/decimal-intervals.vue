<template>
    <div>
        <div class="col-lg-9 control-section">
            <div align='center'>
                <ejs-chart style='display:block' ref="chart" :theme='theme' :load='load' align='center' id='chartcontainer'
                    :title='title' :subTitle='subTitle' :primaryXAxis='primaryXAxis' :primaryYAxis='primaryYAxis'
                    :chartArea='chartArea' :width='width' :legendSettings='legendSettings'
                    :axisLabelRender='axisLabelRender' :loaded='loaded'>
                    <e-series-collection>
                        <e-series :dataSource='medalTable' type='Column' xName='country' yName='gold' name='Gold'
                            fill='#D4A017' :columnWidth=0.7 :columnSpacing=0.08 :cornerRadius='cornerRadius'
                            :marker='marker'> </e-series>
                        <e-series :dataSource='medalTable' type='Column' xName='country' yName='silver' name='Silver'
                            fill='#9CA3AF' :columnWidth=0.7 :columnSpacing=0.08 :cornerRadius='cornerRadius'
                            :marker='marker'> </e-series>
                        <e-series :dataSource='medalTable' type='Column' xName='country' yName='bronze' name='Bronze'
                            fill='#B87333' :columnWidth=0.7 :columnSpacing=0.08 :cornerRadius='cornerRadius'
                            :marker='marker'> </e-series>
                    </e-series-collection>
                </ejs-chart>
            </div>
            <div class="ad-labels-row">
                <span class="ad-labels-title">Y-axis labels with <code>allowDecimals: {{ allowDecimalsValue }}</code></span>
                <span class="ad-labels" aria-live="polite">
                    <span v-for="label in labels" :key="label.text" :class="['ad-chip', label.isDecimal ? 'ad-chip-decimal' : '']"
                        :title="label.isDecimal ? 'No country can win ' + label.text + ' medals' : label.text + ' medals'">{{ label.text }}</span>
                </span>
            </div>
        </div>
        <div class="col-lg-3 property-section">
            <table id="property" title="Properties" style="width: 100%">
                <tr style="height: 50px">
                    <td style="width: 60%">
                        <div>Allow Decimals:</div>
                    </td>
                    <td style="width: 40%">
                        <div>
                            <ejs-switch id="allowDecimals" :checked="false" :change="change"
                                aria-label="Allow decimals in the Y-axis labels"></ejs-switch>
                        </div>
                    </td>
                </tr>
                <tr>
                    <td colspan="2">
                        <div class="ad-legend"><span class="ad-chip">1</span> Whole-number axis label</div>
                        <div class="ad-legend"><span class="ad-chip ad-chip-decimal">0.5</span> Decimal axis label, not applicable to medal counts</div>
                    </td>
                </tr>
            </table>
        </div>
        <div id="action-description">
            <p>
                This Vue Chart example shows the gold, silver and bronze medals won by the countries ranked 14th to 17th
                at the Milano Cortina 2026 Winter Olympics. A medal count is always a whole number, so the Y axis uses
                <code>allowDecimals</code> set to <code>false</code> and shows only whole-number labels. Turn on
                <code>allowDecimals</code> to see the default labels. The decimal labels are drawn in red,
                because no country can win half a medal.
            </p>
        </div>
        <div id="description">
            <p>
                The <a target="_blank" href="https://ej2.syncfusion.com/vue/documentation/api/chart/axis#allowdecimals"
                    aria-label="Navigate to the documentation for allowDecimals in chart axis"><code>allowDecimals</code></a> property of an axis controls whether the automatically calculated interval can be a
                decimal number. It is <code>true</code> by default.
            </p>
            <p>
                The <a target="_blank" href="https://ej2.syncfusion.com/vue/documentation/api/chart/axis#allowdecimals"
                    aria-label="Navigate to the documentation for allowDecimals in chart axis"><code>allowDecimals</code></a> property is applicable only to the numeric axis. It has no effect on other axis
                types, such as the category axis.
            </p>
            <ul>
                <li><code>true</code> – when the data range is small, the axis can use an interval such as 0.5.</li>
                <li><code>false</code> – the interval is rounded up to a whole number, so every label is a whole number. Use this
                    for values that can only be counted, such as medals, people, orders or tickets.</li>
            </ul>
            <p style="font-weight: 500"><b>Injecting Module</b></p>
            <p>
                Chart component features are segregated into individual feature-wise modules. This sample injects the
                <code>ColumnSeries</code>, <code>Category</code>, <code>DataLabel</code> and <code>Legend</code> modules using the
                <code>provide: { chart: [ColumnSeries, Category, DataLabel, Legend] }</code> section.
            </p>
            <p>
                More information on the <a target="_blank" href="https://ej2.syncfusion.com/vue/documentation/api/chart/axis#allowdecimals"
                    aria-label="Navigate to the documentation for allowDecimals in chart axis"><code>allowDecimals</code></a> can be found in this
                <a target="_blank" href="https://help.syncfusion.com/chart-sdk/vue/charts/axis/axis-types/numeric-axis#allow-decimals"
                    aria-label="Navigate to the documentation for Numeric Axis in Vue Chart component">documentation section</a>.
            </p>
        </div>
    </div>
</template>
<style scoped>
.ad-labels-row {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;
    gap: 10px;
    padding: 10px 0 14px;
    font-size: 13px;
}
.ad-labels-title code {
    font-size: 12px;
}
.ad-labels {
    display: inline-flex;
    flex-wrap: wrap;
    gap: 6px;
}
.ad-chip {
    display: inline-block;
    min-width: 28px;
    text-align: center;
    font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
    font-size: 12px;
    font-weight: 600;
    padding: 3px 8px;
    border-radius: 6px;
    background: rgba(99, 102, 241, .14);
    color: #6366f1;
}
.ad-chip-decimal {
    background: rgba(220, 38, 38, .12);
    color: #dc2626;
    text-decoration: line-through;
}
.ad-legend {
    font-size: 12px;
    margin: 8px 0;
    opacity: .85;
}
</style>
<script>
import { Browser } from '@syncfusion/ej2-base';
import { ChartComponent, SeriesDirective, SeriesCollectionDirective, ColumnSeries, Category, DataLabel, Legend } from "@syncfusion/ej2-vue-charts";
import { SwitchComponent } from "@syncfusion/ej2-vue-buttons";
import { loadChartTheme } from "./theme-color";
let theme = loadChartTheme();

export default {
    components: {
        'ejs-chart': ChartComponent,
        'e-series-collection': SeriesCollectionDirective,
        'e-series': SeriesDirective,
        'ejs-switch': SwitchComponent
    },
    data: function () {
        return {
            theme: theme,
            labels: [],
            allowDecimalsValue: false,
            // Final medal table of the Milano Cortina 2026 Winter Olympics, countries ranked 14th to 17th.
            medalTable: [
                { country: 'Australia', gold: 3, silver: 2, bronze: 1 },
                { country: 'Great Britain', gold: 3, silver: 1, bronze: 1 },
                { country: 'Czechia', gold: 2, silver: 2, bronze: 1 },
                { country: 'Slovenia', gold: 2, silver: 1, bronze: 1 }
            ],
            primaryXAxis: {
                valueType: 'Category',
                majorGridLines: { width: 0 },
                majorTickLines: { width: 0 }
            },
            primaryYAxis: {
                title: 'Number of medals',
                // Medals are whole numbers, so the axis must not show labels such as 0.5 or 1.5.
                allowDecimals: false,
                lineStyle: { width: 0 },
                majorTickLines: { width: 0 },
                majorGridLines: { dashArray: '4,4' }
            },
            chartArea: { border: { width: 0 } },
            cornerRadius: { topLeft: 6, topRight: 6 },
            marker: { dataLabel: { visible: true, position: 'Outer', font: { size: '13px', fontWeight: '600' } } },
            title: 'Milano Cortina 2026 Winter Olympics – Medals Won, Ranks 14 to 17',
            subTitle: 'Source: Milano Cortina 2026 final medal table, olympics.com',
            legendSettings: { visible: true, position: 'Top' },
            width: Browser.isDevice ? '100%' : '85%'
        };
    },
    provide: {
        chart: [ColumnSeries, Category, DataLabel, Legend]
    },
    methods: {
        load: function (args) {
            loadChartTheme(args);
        },
        // Draws the decimal labels in red, because a medal count can never be a fraction.
        axisLabelRender: function (args) {
            if (args.axis.name === 'primaryYAxis' && args.value % 1 !== 0) {
                args.labelStyle.color = '#DC2626';
                args.labelStyle.fontWeight = '600';
            }
        },
        // Lists the Y-axis labels below the chart and marks the ones that no medal count can have.
        loaded: function () {
            const axis = this.$refs.chart.ej2Instances.primaryYAxis;
            this.labels = axis.visibleLabels.map(function (label) {
                return { text: label.text, isDecimal: label.value % 1 !== 0 };
            });
            this.allowDecimalsValue = axis.allowDecimals;
        },
        change: function (args) {
            const chart = this.$refs.chart.ej2Instances;
            chart.primaryYAxis.allowDecimals = args.checked;
            chart.refresh();
        }
    }
};
</script>
