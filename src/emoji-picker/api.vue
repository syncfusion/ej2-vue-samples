<template>
  <div>
    <div class="control-section" id="emoji-api">
        <div class="api-layout">
            
            <div class="api-left-column">
                <!-- Emoji Picker preview -->
                <section class="api-preview">
                    <div class="api-preview-header">
                        <h3>Emoji Picker playground</h3>
                        <p>Open the picker, then adjust its properties to see the changes live.</p>
                    </div>
                    <div class="api-picker-actions">
                        <ejs-emojipicker v-if="!destroyed" id="api-picker" ref="picker" aria-label="Choose an emoji"
                            :enableSearch="state.enableSearch" :showRecent="state.showRecent" :disabled="state.disabled"
                            :enableRtl="state.enableRtl" :enablePersistence="state.enablePersistence" :items="state.items"
                            :iconCss="state.iconCss" :popupWidth="state.popupWidth" :popupHeight="state.popupHeight"
                            :created="onCreated" :beforeOpen="onBeforeOpen" :open="onOpen" :search="onSearch"
                            :select="onSelect" :beforeClose="onBeforeClose" :close="onClose" :destroyed="onDestroyed">
                        </ejs-emojipicker>
                        <p id="api-selection" aria-live="polite">
                            {{ selection }}
                        </p>
                    </div>
                </section>
                <!-- Event Log -->
                <section class="api-event-log">
                    <div class="api-log-heading">
                        <div>
                            <h4>Event log</h4>
                            <p class="api-hint">Latest 20 entries</p>
                        </div>
                        <button id="api-clear" type="button" class="e-btn e-primary" @click="events = []">
                            Clear
                        </button>
                    </div>
                    <ol id="api-events"
                        aria-label="Picker events"
                        aria-live="polite"
                        aria-relevant="additions">
              <li v-for="entry in events" :key="entry.id" :title="entry.time">
                <strong class="api-event-name">{{ entry.name }}</strong>
                <span class="api-event-description"> {{ entry.description }}</span>
                <span v-if="entry.detail" class="api-event-detail"> — {{ entry.detail }}</span>
              </li>
            </ol>
                </section>
            </div>
            
            <aside class="api-sidebar">
                <!-- Properties -->
                <section class="api-properties">
                    <h3>Properties</h3>
                    <div class="api-property">
                        <label for="api-enableSearch">Enable search</label>
                        <input id="api-enableSearch" type="checkbox" :checked="state.enableSearch" @change="update({ enableSearch: $event.target.checked })">
                    </div>
                    <div class="api-property">
                        <label for="api-showRecent">Show recent</label>
                        <input id="api-showRecent" type="checkbox" :checked="state.showRecent" @change="update({ showRecent: $event.target.checked })">
                    </div>
                    <div class="api-property">
                        <label for="api-disabled">Disabled</label>
                        <input id="api-disabled" type="checkbox" :checked="state.disabled" @change="update({ disabled: $event.target.checked })">
                    </div>
                    <div class="api-property">
                        <label for="api-enableRtl">Right to left</label>
                        <input id="api-enableRtl" type="checkbox" :checked="state.enableRtl" @change="update({ enableRtl: $event.target.checked })">
                    </div>
                    <div class="api-property">
                        <label for="api-enablePersistence">Persistence</label>
                        <input id="api-enablePersistence" type="checkbox" :checked="state.enablePersistence" @change="update({ enablePersistence: $event.target.checked })">
                    </div>
                    <div class="api-property">
                        <label for="api-icon">Icon</label>
                        <ejs-dropdownlist id="api-icon" cssClass="emoji-api-options" :dataSource="iconOptions" value="Smile" :change="onIconChange"></ejs-dropdownlist>
                    </div>
                    <div class="api-property">
                        <label for="api-popupWidth">Popup width (px)</label>
                        <ejs-numerictextbox id="api-popupWidth" :min="240" :max="480" format="n0" :decimals="0" :validateDecimalOnType="true" placeholder="auto" :showClearButton="true" :change="(args) => onSizeChange('popupWidth', args)"></ejs-numerictextbox>
                    </div>
                    <div class="api-property">
                        <label for="api-popupHeight">Popup height (px)</label>
                        <ejs-numerictextbox id="api-popupHeight" :min="200" :max="400" format="n0" :decimals="0" :validateDecimalOnType="true" placeholder="auto" :showClearButton="true" :change="(args) => onSizeChange('popupHeight', args)"></ejs-numerictextbox>
                    </div>
                </section>
                <!-- Methods -->
                <section class="api-methods-section">
                    <h3>Methods</h3>
                    <div class="api-methods">
                        <button id="api-show" type="button" class="e-btn e-primary" :disabled="destroyed" @click="callMethod('show')">Show</button>
                        <button id="api-hide" type="button" class="e-btn e-primary" :disabled="destroyed" @click="callMethod('hide')">Hide</button>
                        <button id="api-toggle" type="button" class="e-btn e-primary" :disabled="destroyed" @click="callMethod('toggle')">Toggle</button>
                        <button id="api-focusIn" type="button" class="e-btn e-primary" :disabled="destroyed" @click="callMethod('focusIn')">Focus in</button>
                        <button id="api-lifecycle" type="button" class="e-btn e-primary" @click="toggleLifecycle">{{ destroyed ? 'Re-create' : 'Destroy' }}</button>
                    </div>
                </section>
            </aside>
        </div>
    </div>
    <div id="action-description">
        <p>This sample demonstrates the Emoji Picker properties, methods, and events through an interactive playground with options to configure the component and monitor its events.</p>
    </div>

    <div id="description">
        <ul>
            <li>Demonstrates dynamic configuration of properties, including <code>enableSearch</code>, <code>showRecent</code>, <code>disabled</code>, <code>enableRtl</code>, and <code>enablePersistence</code>.</li>
            <li>Demonstrates trigger icon customization using <code>iconCss</code> and popup sizing using <code>popupWidth</code> and <code>popupHeight</code>.</li>
            <li>Demonstrates the <code>show()</code>, <code>hide()</code>, <code>toggle()</code>, and <code>focusIn()</code> methods.</li>
            <li>Provides options to destroy and recreate the Emoji Picker instance.</li>
            <li>Displays component lifecycle and interaction events, including <code>created</code>, <code>beforeOpen</code>, <code>open</code>, <code>search</code>, <code>select</code>, <code>beforeClose</code>, <code>close</code>, and <code>destroyed</code>.</li>
            <li>Displays selected emoji details and search query results in the event log.</li>
            <li>Maintains the latest 20 event entries and provides an option to clear the event log.</li>
        </ul>
    </div>
  </div>
</template>
<script>
import { EmojiPickerComponent } from '@syncfusion/ej2-vue-emoji-picker';
import { DropDownListComponent } from '@syncfusion/ej2-vue-dropdowns';
import { NumericTextBoxComponent } from '@syncfusion/ej2-vue-inputs';
import { closest } from '@syncfusion/ej2-base';

let entryId = 0;

export default {
  components: {
    'ejs-emojipicker': EmojiPickerComponent,
    'ejs-dropdownlist': DropDownListComponent,
    'ejs-numerictextbox': NumericTextBoxComponent
  },
  data() {
    return {
      iconOptions: ['Smile', 'Heart', 'Star'],
      events: [],
      selection: 'No emoji selected yet',
      destroyed: false,
      state: {
        enableSearch: true,
        showRecent: true,
        disabled: false,
        enableRtl: false,
        enablePersistence: false,
        items: [],
        iconCss: 'e-icons e-emoji',
        popupWidth: 'auto',
        popupHeight: 'auto'
      }
    };
  },
  methods: {
    // Event logging
    logEvent(name, description, detail) {
      this.events.unshift({ id: entryId++, name: name, description: description, detail: detail, time: new Date().toLocaleTimeString() });
      if (this.events.length > 20) {
        this.events.length = 20;
      }
    },
    // Update picker properties
    update(properties) {
      Object.assign(this.state, properties);
    },
    onCreated() { this.logEvent('created', 'event is called'); },
    onBeforeOpen() { this.logEvent('beforeOpen', 'event is called'); },
    onOpen() { this.logEvent('open', 'event is called'); },
    onSearch(args) {
      this.logEvent('search', 'event is called', '"' + args.query + '", ' + args.items.length + ' results');
    },
    onSelect(args) {
      this.selection = args.item.value + ' ' + args.item.name;
      this.logEvent('select', 'event is called', args.item.value + ', ' + args.item.name + ', source: ' + args.source);
    },
    onBeforeClose(args) {
      const target = args.event && args.event.target;
      args.cancel = target instanceof Element && !!closest(target, '.api-sidebar');
      this.logEvent('beforeClose', 'event is called');
    },
    onClose() { this.logEvent('close', 'event is called'); },
    onDestroyed() { this.logEvent('destroyed', 'event is called'); },
    onIconChange(args) {
      this.update({
        iconCss: args.value === 'Heart' ? 'e-icons e-api-heart' :
          args.value === 'Star' ? 'e-icons e-api-star' :
            'e-icons e-emoji'
      });
    },
    onSizeChange(property, args) {
      this.update({ [property]: args.value == null ? 'auto' : args.value + 'px' });
    },
    // Picker methods
    callMethod(method) {
      if (this.destroyed) {
        return;
      }
      this.logEvent(method, 'action is called');
      this.$refs.picker.ej2Instances[method]();
      this.logEvent(method, 'action is completed');
    },
    // Destroy and recreate
    toggleLifecycle() {
      if (this.destroyed) {
        this.destroyed = false;
        this.logEvent('create', 'action is completed');
      } else {
        this.logEvent('destroy', 'action is called');
        this.destroyed = true;
        this.logEvent('destroy', 'action is completed');
      }
    }
  }
};
</script>
<style>
    #emoji-api {
        padding: 14px 20px;
    }

    /* Main layout */
    #emoji-api .api-layout {
        display: grid;
        grid-template-columns: minmax(0, 1fr) 340px;
        gap: 18px;
        width: 100%;
        max-width: 1360px;
        height: 500px;
        margin: 0 auto;
    }

    /* Common card styling */
    #emoji-api .api-preview,
    #emoji-api .api-event-log,
    #emoji-api .api-properties,
    #emoji-api .api-methods-section {
        box-sizing: border-box;
        background: #fff;
        border: 1px solid #d5d9e0;
        border-radius: 9px;
    }

    #emoji-api h3 {
        margin: 0;
        font-size: 20px;
        font-weight: 600;
    }

    #emoji-api h4 {
        margin: 0;
        font-size: 16px;
        font-weight: 600;
    }

    /* Left column */
    #emoji-api .api-left-column {
        display: grid;
        grid-template-rows: auto minmax(0, 1fr);
        gap: 14px;
        min-width: 0;
        min-height: 0;
    }

    /* Preview */
    #emoji-api .api-preview {
        padding: 18px 20px;
    }

    #emoji-api .api-preview-header p {
        margin: 6px 0 15px;
        color: #697586;
        font-size: 13px;
    }

    #emoji-api .api-picker-actions {
        display: flex;
        align-items: center;
        gap: 12px;
        min-height: 38px;
    }

    #emoji-api #api-selection {
        margin: 0;
        font-size: 14px;
    }

    /* Event Log */
    #emoji-api .api-event-log {
        display: flex;
        flex-direction: column;
        min-height: 0;
        padding: 16px 18px;
    }

    #emoji-api .api-log-heading {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
    }

    #emoji-api .api-hint {
        margin: 5px 0 0;
        color: #7a8492;
        font-size: 12px;
    }

    /* Event entries */
    #emoji-api #api-events {
        flex: 1;
        min-height: 0;
        margin: 12px 0 0;
        padding: 0;
        overflow-y: auto;
        list-style: none;
    }

    #emoji-api #api-events li {
        display: block;
        padding: 7px 5px;
        border-bottom: 1px solid #edf0f3;
        font-size: 14px;
        line-height: 1.5;
        overflow-wrap: anywhere;
    }

    /* Highlight event/action name */
    #emoji-api .api-event-name {
        color: #159447;
        font-weight: 600;
    }

    #emoji-api .api-event-description {
        color: #202124;
    }

    #emoji-api .api-event-detail {
        color: #697586;
    }

    /* Right column */
    #emoji-api .api-sidebar {
        display: grid;
        grid-template-rows: minmax(0, 1fr) auto;
        gap: 12px;
        min-width: 0;
        min-height: 0;
    }

    /* Properties */
    #emoji-api .api-properties {
        min-height: 0;
        padding: 15px 17px;
    }

    #emoji-api .api-properties h3 {
        margin-bottom: 10px;
    }

    #emoji-api .api-property {
        display: grid;
        grid-template-columns: minmax(0, 1fr) 145px;
        align-items: center;
        gap: 8px;
        min-height: 27px;
        margin: 5px 0;
    }

    #emoji-api .api-property > label {
        min-width: 0;
        font-size: 13px;
        font-weight: 500;
    }

    /* Checkboxes */
    #emoji-api .api-property input[type="checkbox"] {
        justify-self: end;
        width: 16px;
        height: 16px;
        margin: 0 3px;
        accent-color: #4f46e5;
        cursor: pointer;
    }

    /* Syncfusion controls */
    #emoji-api .api-property .e-control-wrapper,
    #emoji-api .api-property .e-input-group {
        width: 145px !important;
        max-width: 100%;
        min-width: 0;
        box-sizing: border-box;
        justify-self: end;
    }

    /* Methods */
    #emoji-api .api-methods-section {
        padding: 13px 17px;
    }

    #emoji-api .api-methods-section h3 {
        margin-bottom: 10px;
    }

    #emoji-api .api-methods {
        display: grid;
        grid-template-columns: repeat(4, minmax(0, 1fr));
        gap: 7px;
    }

    #emoji-api .api-methods .e-btn {
        width: 100%;
        min-width: 0;
        padding: 6px 5px;
        font-size: 12px;
    }

    /* Medium screens */
    @media (max-width: 1000px) {
        #emoji-api .api-layout {
            grid-template-columns: minmax(0, 1fr) 310px;
            gap: 12px;
        }

        #emoji-api .api-property {
            grid-template-columns: minmax(0, 1fr) 125px;
        }

        #emoji-api .api-property .e-control-wrapper,
        #emoji-api .api-property .e-input-group {
            width: 125px !important;
        }
    }

    /* Mobile */
    @media (max-width: 767px) {
        #emoji-api {
            padding: 10px;
        }

        #emoji-api .api-layout {
            display: flex;
            flex-direction: column;
            height: auto;
        }

        #emoji-api .api-left-column {
            display: flex;
            flex-direction: column;
        }

        #emoji-api .api-preview {
            min-height: 130px;
        }

        #emoji-api .api-event-log {
            min-height: 220px;
        }

        #emoji-api .api-sidebar {
            display: flex;
            flex-direction: column;
        }

        #emoji-api .api-properties {
            overflow: visible;
        }
    }
/* The e-icons font has no heart or star glyph, so the API icon options draw them with text. */
.e-icons.e-api-heart::before {
    content: '\2665';
    font-family: Arial, sans-serif;
    font-size: 20px;
}

.e-icons.e-api-star::before {
    content: '\2605';
    font-family: Arial, sans-serif;
    font-size: 20px;
}
</style>
