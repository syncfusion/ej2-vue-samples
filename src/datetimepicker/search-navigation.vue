<template>
<div class="col-lg-8 control-section">
    <div id="wrapper">
        <ejs-datetimepicker id="datetimepicker" placeholder="Type a date to navigate" format="M/d/yyyy h:mm a" :enableSearchNavigation="true" :searchNavigationDelay="searchDelay"></ejs-datetimepicker>
        <div id="searchStatus" class="searchStatus" aria-live="polite">For example: 12/25/2026 10:30 AM</div>
    </div>
</div>
<div class="col-lg-4 property-panel">
    <div class="property-panel-section">
        <div class="property-panel-header">Properties</div>
        <div class="property-panel-content">
            <label class="example-label" for="searchDelay">Search navigation delay (ms)</label>
            <ejs-numerictextbox id="searchDelay" :value="200" :min="0" :step="100" format="###.## ms" @change="onDelayChange"></ejs-numerictextbox>
        </div>
    </div>
</div>
<div id="action-description">
    <p>
        This sample demonstrates the search navigation feature in the DateTimePicker. Type a complete date in the input, and the popup opens and navigates to that date without changing the selected value. Use the properties panel to change the delay before the calendar navigates.
    </p>
</div>
<div id="description">
    <p>
        The DateTimePicker has an <code>enableSearchNavigation</code> property. When it is enabled, the calendar follows the date typed in the input. Use <code>searchNavigationDelay</code> to set the delay, in milliseconds, between the last keystroke and the navigation. Navigation only moves the calendar view and highlights the date; the value is committed when you press Enter or select a date. The <code>searchNavigating</code> event triggers before the calendar navigates and can cancel it, and the <code>searchNavigated</code> event triggers after it navigates. Only the date portion of the typed text is used to navigate; pick the time from the time list.
    </p>
</div>
</template>

<script>

import { DateTimePickerComponent } from "@syncfusion/ej2-vue-calendars";
import { NumericTextBoxComponent } from "@syncfusion/ej2-vue-inputs";

export default {
  data: function() {
    return {
      searchDelay: 200
    };
  },
  methods: {
    onDelayChange: function(args) {
      this.searchDelay = args.value;
    }
  },
  components: {
    'ejs-datetimepicker': DateTimePickerComponent,
    'ejs-numerictextbox': NumericTextBoxComponent
  }
};
</script>

<style scoped>
#wrapper {
  text-align: center;
  max-width: 246px;
  margin: 30px auto;
  padding-top: 50px;
}
.searchStatus {
  margin-top: 16px;
  font-size: 13px;
}
</style>
