<!-- Sample for BPMN Editor -->

<template>
  <div class="control-pane">
    <div class="control-section bpmn-editor-sample">
      <div class="bpmn-toolbar" role="toolbar" aria-label="BPMN editor">
        <div class="bpmn-toolbar-group">
          <ejs-button iconCss="e-icons e-folder-open" v-on:click="openFileDialog">Open .bpmn</ejs-button>
          <ejs-button :isPrimary="true" iconCss="e-icons e-save" v-on:click="saveBpmn">Save .bpmn</ejs-button>
        </div>
        <div class="bpmn-toolbar-group">
          <label class="bpmn-inline-label" for="bpmn-example">Example</label>
          <ejs-dropdownlist id="bpmn-example" width="230px" :value="example" placeholder="Choose an example"
            :dataSource="exampleItems" :fields="listFields" :change="onExampleChange"></ejs-dropdownlist>
        </div>
        <div class="bpmn-toolbar-group">
          <ejs-button cssClass="e-flat" iconCss="e-icons e-undo" :disabled="!history.undo" title="Undo (Ctrl+Z)"
            aria-label="Undo" v-on:click="undo"></ejs-button>
          <ejs-button cssClass="e-flat" iconCss="e-icons e-redo" :disabled="!history.redo" title="Redo (Ctrl+Y)"
            aria-label="Redo" v-on:click="redo"></ejs-button>
          <ejs-button :cssClass="'e-flat' + (tool === 'select' ? ' e-active' : '')" iconCss="e-icons e-mouse-pointer"
            title="Select" aria-label="Select" v-on:click="selectTool"></ejs-button>
          <ejs-button :cssClass="'e-flat' + (tool === 'pan' ? ' e-active' : '')" iconCss="e-icons e-pan" title="Pan"
            aria-label="Pan" v-on:click="panTool"></ejs-button>
        </div>
        <div class="bpmn-toolbar-spacer"></div>
        <div class="bpmn-toolbar-group">
          <ejs-button cssClass="e-flat" iconCss="e-icons e-zoom-out" title="Zoom out" aria-label="Zoom out"
            v-on:click="zoomOut"></ejs-button>
          <span class="bpmn-zoom" aria-live="polite">{{ zoom }}%</span>
          <ejs-button cssClass="e-flat" iconCss="e-icons e-zoom-in" title="Zoom in" aria-label="Zoom in"
            v-on:click="zoomIn"></ejs-button>
          <ejs-button cssClass="e-flat" iconCss="e-icons e-zoom-to-fit" title="Fit to page" v-on:click="fitDiagram">Fit</ejs-button>
        </div>
      </div>

      <div class="bpmn-body">
        <aside class="bpmn-palette" aria-label="Shapes">
          <ejs-symbolpalette id="bpmn-palette" expandMode="Single" :palettes="palettes" :enableSearch="true"
            width="100%" height="700px" :symbolHeight="110" :symbolWidth="100" :symbolMargin="symbolMargin"
            :getSymbolInfo="getSymbolInfo" :getNodeDefaults="getPaletteNodeDefaults"></ejs-symbolpalette>
        </aside>

        <main class="bpmn-canvas" aria-label="Diagram" @dragover="onCanvasDragOver" @drop="onCanvasDrop">
          <ejs-diagram ref="diagramObject" id="bpmn-diagram" width="100%" height="660px" :snapSettings="snapSettings"
            :getNodeDefaults="taskLabelBelowIcon" :getConnectorDefaults="getConnectorDefaults"
            :selectionChange="onSelectionChange" :historyChange="onHistoryChange" :scrollChange="onScrollChange"
            :contextMenuSettings="contextMenuSettings" :contextMenuOpen="contextMenuOpen"
            :contextMenuClick="contextMenuClick"></ejs-diagram>
          <div class="bpmn-status" role="status">
            <span :class="'bpmn-status-tone bpmn-' + status.tone">
              <span :class="'e-icons ' + statusIconClass" aria-hidden="true"></span>
              {{ status.text }}
            </span>
            <span v-if="status.file" class="bpmn-file">{{ status.file }}</span>
            <span v-if="report && report.title === 'Import report' && status.tone !== 'error'" class="bpmn-muted">from {{ report.source }}</span>
            <button v-if="report" type="button" class="bpmn-link" @click="reportOpen = true">View {{ report.title.toLowerCase() }}</button>
            <span class="bpmn-toolbar-spacer"></span>
            <span v-if="dirty" class="bpmn-muted">Unsaved changes</span>
            <span class="bpmn-muted">Drop a .bpmn file here to open it</span>
          </div>
        </main>

        <aside class="bpmn-properties" aria-label="Properties">
          <div v-if="!selection" class="bpmn-empty">
            <h2>Properties</h2>
            <p>Select a shape or flow to edit it. Right-click a shape for more BPMN options.</p>
          </div>
          <div v-else class="bpmn-fields" :key="selection.id">
            <div class="bpmn-heading">
              <h2>{{ selection.label }}</h2>
              <span class="bpmn-id">{{ selection.id }}</span>
            </div>
            <ejs-textbox v-if="selection.kind !== 'Flow' || selection.flow !== 'Association'" floatLabelType="Always"
              placeholder="Name" :value="selection.name" :change="onNameChange"></ejs-textbox>
            <ejs-dropdownlist v-if="selection.kind === 'Task'" floatLabelType="Always" placeholder="Task type"
              :dataSource="taskTypes" :value="selection.taskType" :change="onTaskTypeChange"></ejs-dropdownlist>
            <template v-if="selection.kind === 'Task' || selection.kind === 'SubProcess'">
              <ejs-dropdownlist floatLabelType="Always" placeholder="Loop" :dataSource="loopTypes" :fields="listFields"
                :value="selection.loop" :change="onLoopChange"></ejs-dropdownlist>
              <ejs-checkbox label="Compensation" :checked="selection.compensation" :change="onCompensationChange"></ejs-checkbox>
            </template>
            <template v-if="selection.kind === 'Event'">
              <ejs-dropdownlist floatLabelType="Always" placeholder="Event type" :dataSource="eventTypes"
                :fields="listFields" :value="selection.eventType" :change="onEventTypeChange"></ejs-dropdownlist>
              <ejs-dropdownlist floatLabelType="Always" placeholder="Trigger" :dataSource="triggers"
                :value="selection.trigger" :change="onTriggerChange"></ejs-dropdownlist>
            </template>
            <ejs-dropdownlist v-if="selection.kind === 'Gateway'" floatLabelType="Always" placeholder="Gateway type"
              :dataSource="gatewayTypes" :fields="listFields" :value="selection.gatewayType"
              :change="onGatewayTypeChange"></ejs-dropdownlist>
            <ejs-checkbox v-if="selection.kind === 'Data' && selection.label === 'Data object'" label="Collection"
              :checked="selection.collection" :change="onCollectionChange"></ejs-checkbox>
            <ejs-dropdownlist v-if="selection.kind === 'Flow' && selection.flow === 'Sequence'" floatLabelType="Always"
              placeholder="Flow type" :dataSource="sequenceTypes" :fields="listFields" :value="selection.sequence"
              :change="onSequenceChange"></ejs-dropdownlist>
            <section v-if="selection.kept.length" class="bpmn-kept" aria-label="Kept from the imported file">
              <h3><span class="e-icons e-circle-info" aria-hidden="true"></span>Kept from the imported file</h3>
              <ul>
                <li v-for="(line, index) in selection.kept" :key="index">{{ line }}</li>
              </ul>
              <p>These aren&rsquo;t edited here, but they&rsquo;re written back unchanged when you save.</p>
            </section>
          </div>
        </aside>
      </div>

      <ejs-dialog :visible="reportOpen" :isModal="true" width="560px" :showCloseIcon="true" :closeOnEscape="true"
        :header="report ? report.title : ''" :close="closeReport" target=".bpmn-editor-sample" :buttons="reportButtons">
        <div v-if="report" class="bpmn-report">
          <p class="bpmn-report-file"><span class="bpmn-file">{{ report.fileName }}</span> <span class="bpmn-muted">{{ report.source }}</span></p>
          <p :class="'bpmn-report-summary bpmn-' + reportTone">
            {{ reportSummary }}
            {{ report.shapes }} shapes and {{ report.flows }} flows.
          </p>
          <ul v-if="report.rows.length" class="bpmn-report-rows">
            <li v-for="row in report.rows" :key="row.code">
              <span :class="'bpmn-chip bpmn-chip-' + row.kind.toLowerCase()">{{ row.kind }}</span>
              <div>
                <p>{{ row.text }}</p>
                <p class="bpmn-code">{{ row.code }}{{ row.ids.length ? ' · ' + row.ids.slice(0, 3).join(', ') + (row.ids.length > 3 ? ' …' : '') : '' }}</p>
              </div>
              <button v-if="row.kind === 'Check' && row.ids.length && report.title === 'Import report'" type="button"
                class="bpmn-link" @click="showElement(row.ids[0])">Show</button>
            </li>
          </ul>
          <p v-else class="bpmn-muted">No notes.</p>
        </div>
      </ejs-dialog>
    </div>

    <div id="action-description">
        <p>
            This sample demonstrates a hotel booking process using the BPMN shapes available in the Syncfusion Diagram component.
            Explore the symbol palette, editing tools, and BPMN 2.0 import and export capabilities to create and modify BPMN diagrams.
        </p>
    </div>
    <div id="description">
        <p>
            The hotel booking workflow demonstrates how to define process stages as BPMN nodes and connect them using BPMN flows.
            The symbol palette provides predefined BPMN events, activities, gateways, data objects, annotations, sequence flows,
            message flows, and association flows that can be dragged onto the canvas to create a diagram. The invoice approval
            and order fulfillment examples demonstrate importing BPMN 2.0 diagrams containing pools, lanes, and other process elements.
            Undo and redo operations are available while editing the diagram.
        </p>
        <p>
            Use the properties panel and context menu to configure BPMN properties such as task type, event trigger, gateway type,
            loop, and compensation. The <code>importFromBpmn</code> method imports BPMN 2.0 XML from a string, Blob, or File and
            returns the import status and diagnostic information. The <code>exportToBpmn</code> method exports the edited diagram
            as BPMN 2.0 XML. Import diagnostics help identify elements that may require review when diagrams are exchanged between
            different BPMN modeling tools.
        </p>
        <p>
            BPMN shapes and flows are enabled by injecting the <code>BpmnDiagrams</code> module. Inject the
            <code>UndoRedo</code> module to support history operations, <code>DiagramContextMenu</code> to provide BPMN-related
            context menu options, and <code>ImportAndExportBPMN</code> to import and export BPMN files. The
            <code>PrintAndExport</code> module enables printing and image export.
        </p>
    </div>
  </div>
</template>

<style src="./bpmn-editor.css"></style>

<script>
import {
  DiagramComponent, SymbolPaletteComponent, BpmnDiagrams, UndoRedo, ImportAndExportBPMN, PrintAndExport,
  DiagramTools, SnapConstraints, DiagramContextMenu, Node, Connector, NodeConstraints
} from "@syncfusion/ej2-vue-diagrams";
import { ButtonComponent, CheckBoxComponent } from "@syncfusion/ej2-vue-buttons";
import { DropDownListComponent } from "@syncfusion/ej2-vue-dropdowns";
import { TextBoxComponent } from "@syncfusion/ej2-vue-inputs";
import { DialogComponent } from "@syncfusion/ej2-vue-popups";
import { bpmnExamples } from "./bpmn-editor-data";

/**
 * BPMN editor: open a BPMN 2.0 file from another modeler, edit it, and save it back as BPMN.
 */

let diagram;

// ---------- Palette ----------

// Symbol ids are used as CSS selectors by the palette, so they have no spaces; the label is what people see.
function flowNode(id, label, width, height, shape) {
  return { id: id, width: width, height: height, shape: shape, tooltip: { content: label }, addInfo: { label: label } };
}

function flow(id, label, shape) {
  return {
    id: id, type: 'Orthogonal', sourcePoint: { x: 0, y: 0 }, targetPoint: { x: 50, y: 50 }, shape: shape,
    tooltip: { content: label }, addInfo: { label: label }
  };
}

const palettes = [
  {
    id: 'events', title: 'Events', expanded: true, symbols: [
      flowNode('StartEvent', 'Start', 40, 40, { type: 'Bpmn', shape: 'Event', event: { event: 'Start' } }),
      flowNode('IntermediateEvent', 'Intermediate', 40, 40, { type: 'Bpmn', shape: 'Event', event: { event: 'Intermediate' } }),
      flowNode('EndEvent', 'End', 40, 40, { type: 'Bpmn', shape: 'Event', event: { event: 'End' } }),
      flowNode('NonInterruptingStartEvent', 'NonInterruptingStart', 40, 40, { type: 'Bpmn', shape: 'Event',
        event: { event: 'NonInterruptingStart' } })
    ]
  },
  {
    id: 'activities', title: 'Activities', expanded: true, symbols: [
      flowNode('Task', 'Task', 96, 64, { type: 'Bpmn', shape: 'Activity', activity: { activity: 'Task' } }),
      flowNode('SubProcess', 'Sub-process', 96, 64, {
        type: 'Bpmn', shape: 'Activity', activity: { activity: 'SubProcess', subProcess: { collapsed: true } }
      }),
      flowNode('CallActivity', 'Call activity', 96, 64, { type: 'Bpmn', shape: 'Activity', activity: { activity: 'Task', task: { call: true } } }),
      flowNode('UserTask', 'User task', 96, 64, { type: 'Bpmn', shape: 'Activity',
        activity: { activity: 'Task', task: { type: 'User' } } })
    ]
  },
  {
    id: 'gateways', title: 'Gateways', expanded: true, symbols: [
      flowNode('ExclusiveGateway', 'Exclusive', 50, 50, { type: 'Bpmn', shape: 'Gateway', gateway: { type: 'Exclusive' } }),
      flowNode('ParallelGateway', 'Parallel', 50, 50, { type: 'Bpmn', shape: 'Gateway', gateway: { type: 'Parallel' } }),
      flowNode('InclusiveGateway', 'Inclusive', 50, 50, { type: 'Bpmn', shape: 'Gateway', gateway: { type: 'Inclusive' } }),
      flowNode('EventBasedGateway', 'Event-based', 50, 50, { type: 'Bpmn', shape: 'Gateway', gateway: { type: 'EventBased' } })
    ]
  },
  {
    id: 'data', title: 'Data and artifacts', expanded: true, symbols: [
      flowNode('DataObject', 'Data object', 40, 50, { type: 'Bpmn', shape: 'DataObject', dataObject: { type: 'None' } }),
      flowNode('DataStore', 'Data store', 50, 50, { type: 'Bpmn', shape: 'DataSource' }),
      flowNode('TextAnnotation', 'Annotation', 90, 50, { type: 'Bpmn', shape: 'TextAnnotation' })
    ]
  },
  {
    id: 'flows', title: 'Flows', expanded: true, symbols: [
      flow('SequenceFlow', 'Sequence', { type: 'Bpmn', flow: 'Sequence', sequence: 'Normal' }),
      flow('MessageFlow', 'Message', { type: 'Bpmn', flow: 'Message', message: 'Default' }),
      flow('AssociationFlow', 'Association', { type: 'Bpmn', flow: 'Association', association: 'Directional' })
    ]
  }
];

// Hotel booking template: declare the BPMN nodes and connectors directly in this sample.
const hotelBookingNodes = [
    { id: 'Start_BookingRequested', width: 40, height: 40, offsetX: 35, offsetY: 230,
        shape: { type: 'Bpmn', shape: 'Event', event: { event: 'Start' } } },
    { id: 'HazardEnd', width: 40, height: 40, offsetX: 305, offsetY: 420,
        annotations: [{ content: 'Hazard', verticalAlignment: 'Top', margin: { top: 20 } }],
        shape: { type: 'Bpmn', shape: 'Event', event: { event: 'End' } } },
    { id: 'CancelledEnd', width: 40, height: 40, offsetX: 545, offsetY: 420,
        annotations: [{ content: 'Cancelled', verticalAlignment: 'Top', margin: { top: 20 } }],
        shape: { type: 'Bpmn', shape: 'Event', event: { event: 'End', trigger: 'Cancel' } } },
    { id: 'End_TripBooked', width: 40, height: 40, offsetX: 665, offsetY: 230,
        annotations: [{ content: 'Trip booked', verticalAlignment: 'Top', margin: { top: 20 } }],
        shape: { type: 'Bpmn', shape: 'Event', event: { event: 'End' } } },
    { id: 'Start_Tx', width: 30, height: 30, margin: { left: 40, top: 80 },
        shape: { type: 'Bpmn', shape: 'Event', event: { event: 'Start' } } },
    { id: 'Task_BookHotel', width: 95, height: 70, margin: { left: 110, top: 20 },
        annotations: [{ content: 'Book hotel', offset: { x: 0.5, y: 0.6 } }],
        shape: { type: 'Bpmn', shape: 'Activity',
            activity: { activity: 'Task', task: { type: 'Service', loop: 'ParallelMultiInstance' } } } },
    { id: 'Boundary_Compensate', width: 30, height: 30, margin: { left: 170, top: 100 },
        shape: { type: 'Bpmn', shape: 'Event', event: { event: 'Intermediate', trigger: 'Compensation' } } },
    { id: 'Task_ChargeCard', width: 95, height: 70, margin: { left: 290, top: 20 },
        annotations: [{ content: 'Charge credit card', offset: { x: 0.5, y: 0.6 } }],
        shape: { type: 'Bpmn', shape: 'Activity',
            activity: { activity: 'Task', task: { type: 'Service' } } } },
    { id: 'Boundary_CardDeclined', width: 30, height: 30, margin: { left: 350, top: 100 },
        shape: { type: 'Bpmn', shape: 'Event', event: { event: 'Intermediate', trigger: 'Error' } } },
    { id: 'End_TxDone', width: 30, height: 30, margin: { left: 440, top: 80 },
        shape: { type: 'Bpmn', shape: 'Event', event: { event: 'End' } } },
    { id: 'Task_CancelHotel', width: 90, height: 80, margin: { left: 240, top: 160 },
        annotations: [{ content: 'Cancel hotel reservation', offset: { x: 0.5, y: 0.6 } }],
        shape: { type: 'Bpmn', shape: 'Activity',
            activity: { activity: 'Task', task: { type: 'User', compensation: true } } } },
    { id: 'End_PaymentFailed', width: 30, height: 30, margin: { left: 440, top: 210 },
        shape: { type: 'Bpmn', shape: 'Event', event: { event: 'End', trigger: 'Cancel' } } },
    { id: 'Tx_BookTrip', width: 520, height: 250, offsetX: 355, offsetY: 230,
        constraints: NodeConstraints.Default | NodeConstraints.AllowDrop,
        shape: { type: 'Bpmn', shape: 'Activity', activity: { activity: 'SubProcess',
            subProcess: { type: 'Transaction', collapsed: false,
                processes: ['Start_Tx', 'Task_BookHotel', 'Boundary_Compensate', 'Task_ChargeCard',
                    'Boundary_CardDeclined', 'End_TxDone', 'Task_CancelHotel', 'End_PaymentFailed'] } } } }
];

const hotelBookingConnectors = [
    { id: 'Flow_ToTransaction', type: 'Orthogonal', sourceID: 'Start_BookingRequested', targetID: 'Tx_BookTrip',
        shape: { type: 'Bpmn', flow: 'Sequence', sequence: 'Normal' } },
    { id: 'Flow_ToTripBooked', type: 'Orthogonal', sourceID: 'Tx_BookTrip', targetID: 'End_TripBooked',
        sourcePortID: 'success', shape: { type: 'Bpmn', flow: 'Sequence', sequence: 'Normal' } },
    { id: 'Flow_FailureToHazard', type: 'Orthogonal', sourceID: 'Tx_BookTrip', targetID: 'HazardEnd',
        sourcePortID: 'failure', annotations: [{ content: 'Booking system failure', offset: 0.5 }],
        segments: [{ type: 'Orthogonal', length: 50, direction: 'Bottom' }],
        shape: { type: 'Bpmn', flow: 'Sequence', sequence: 'Normal' } },
    { id: 'Flow_CancelToCancelled', type: 'Orthogonal', sourceID: 'Tx_BookTrip', targetID: 'CancelledEnd',
        sourcePortID: 'cancel', segments: [{ type: 'Orthogonal', length: 50, direction: 'Bottom' }],
        shape: { type: 'Bpmn', flow: 'Sequence', sequence: 'Normal' } },
    { id: 'Flow_TxToBook', type: 'Orthogonal', sourceID: 'Start_Tx', targetID: 'Task_BookHotel',
        shape: { type: 'Bpmn', flow: 'Sequence', sequence: 'Normal' } },
    { id: 'Flow_BookToCharge', type: 'Orthogonal', sourceID: 'Task_BookHotel', targetID: 'Task_ChargeCard',
        shape: { type: 'Bpmn', flow: 'Sequence', sequence: 'Normal' } },
    { id: 'Flow_ChargeToDone', type: 'Orthogonal', sourceID: 'Task_ChargeCard', targetID: 'End_TxDone',
        shape: { type: 'Bpmn', flow: 'Sequence', sequence: 'Normal' } },
    { id: 'Assoc_Compensate', type: 'Orthogonal', sourceID: 'Boundary_Compensate', targetID: 'Task_CancelHotel',
        shape: { type: 'Bpmn', flow: 'Association', association: 'Directional' },
        style: { strokeDashArray: '2,2' },
        segments: [{ type: 'Orthogonal', length: 30, direction: 'Bottom' }, { type: 'Orthogonal', length: 80, direction: 'Right' }] },
    { id: 'Flow_CannotChargeCard', type: 'Orthogonal', sourceID: 'Boundary_CardDeclined', targetID: 'End_PaymentFailed',
        annotations: [{ content: 'Cannot charge card', offset: 0.5 }],
        segments: [{ type: 'Orthogonal', length: 50, direction: 'Bottom' }],
        shape: { type: 'Bpmn', flow: 'Sequence', sequence: 'Normal' } }
];

// ---------- Context menu for BPMN shapes ----------

//Initializes the context menu for shapes.
const contextMenu = {
  show: true, items: [
    {
      text: 'Ad-Hoc', id: 'Adhoc',
      items: [{ text: 'None', iconCss: 'e-adhocs e-bpmn-event e-bpmn-icons e-None', id: 'AdhocNone' },
      { iconCss: 'e-adhocs e-bpmn-icons e-adhoc', text: 'Ad-Hoc', id: 'AdhocAdhoc' }]
    }, {
      text: 'Loop', id: 'Loop',
      items: [{ text: 'None', iconCss: 'e-loop e-bpmn-icons e-None', id: 'LoopNone' },
      { text: 'Standard', iconCss: 'e-loop e-bpmn-icons e-Loop', id: 'Standard' },
      { text: 'Parallel Multi-Instance', iconCss: 'e-loop e-bpmn-icons e-ParallelMI', id: 'ParallelMultiInstance' },
      { text: 'Sequence Multi-Instance', iconCss: 'e-loop e-bpmn-icons e-SequentialMI', id: 'SequenceMultiInstance' }]
    }, {
      text: 'Compensation', id: 'taskCompensation',
      items: [{ text: 'None', iconCss: 'e-compensation e-bpmn-icons e-None', id: 'CompensationNone' },
      { iconCss: 'e-compensation e-bpmn-icons e-Compensation', text: 'Compensation', id: 'CompensationCompensation' }]
    }, {
      text: 'Activity-Type', id: 'Activity-Type',
      items: [{ text: 'Collapsed sub-process', iconCss: 'e-bpmn-icons e-SubProcess', id: 'CollapsedSubProcess' },
      { iconCss: 'e-bpmn-icons e-Task', text: 'Expanded sub-process', id: 'ExpandedSubProcess' }]
    }, {
      text: 'Boundry', id: 'Boundry',
      items: [{ text: 'Default', iconCss: 'e-boundry e-bpmn-icons e-Default', id: 'Default' },
      { text: 'Call', iconCss: 'e-boundry e-bpmn-icons e-Call', id: 'BoundryCall' },
      { text: 'Event', iconCss: 'e-boundry e-bpmn-icons e-Event', id: 'BoundryEvent' }]
    }, {
      text: 'Data Object', id: 'DataObject',
      items: [{ text: 'None', iconCss: 'e-data e-bpmn-icons e-None', id: 'DataObjectNone' },
      { text: 'Input', iconCss: 'e-data e-bpmn-icons e-DataInput', id: 'Input' },
      { text: 'Output', iconCss: 'e-data e-bpmn-icons e-DataOutput', id: 'Output' }]
    }, {
      text: 'Collection', id: 'collection',
      items: [{ text: 'None', iconCss: 'e-collection e-bpmn-icons e-None', id: 'collectionNone' },
      { text: 'Collection', iconCss: 'e-collection e-bpmn-icons e-ParallelMI', id: 'Collectioncollection' }]
    }, {
      text: 'Call', id: 'DeftCall',
      items: [{ text: 'None', iconCss: 'e-call e-bpmn-icons e-None', id: 'CallNone' },
      { text: 'Call', iconCss: 'e-call e-bpmn-icons e-CallActivity', id: 'CallCall' }]
    }, {
      text: 'Trigger Result', id: 'TriggerResult',
      items: [{ text: 'None', id: 'TriggerNone', iconCss: 'e-trigger e-bpmn-icons e-None' },
      { text: 'Message', id: 'Message', iconCss: 'e-trigger e-bpmn-icons e-InMessage' },
      { text: 'Multiple', id: 'Multiple', iconCss: 'e-trigger e-bpmn-icons e-InMultiple' },
      { text: 'Parallel', id: 'Parallel', iconCss: 'e-trigger e-bpmn-icons e-InParallelMultiple' },
      { text: 'Signal', id: 'Signal', iconCss: 'e-trigger e-bpmn-icons e-InSignal' },
      { text: 'Timer', id: 'Timer', iconCss: 'e-trigger e-bpmn-icons e-InTimer' },
      { text: 'Cancel', id: 'Cancel', iconCss: 'e-trigger e-bpmn-icons e-CancelEnd' },
      { text: 'Escalation', id: 'Escalation', iconCss: 'e-trigger e-bpmn-icons e-InEscalation' },
      { text: 'Error', id: 'Error', iconCss: 'e-trigger e-bpmn-icons e-InError' },
      { text: 'Compensation', id: 'triggerCompensation', iconCss: 'e-trigger e-bpmn-icons e-InCompensation' },
      { text: 'Terminate', id: 'Terminate', iconCss: 'e-trigger e-bpmn-icons e-TerminateEnd' },
      { text: 'Conditional', id: 'Conditional', iconCss: 'e-trigger e-bpmn-icons e-InConditional' },
      { text: 'Link', id: 'Link', iconCss: 'e-trigger e-bpmn-icons e-ThrowLinkin' }
      ]
    },
    {
      text: 'Event Type', id: 'EventType',
      items: [{ text: 'Start', id: 'Start', iconCss: 'e-event e-bpmn-icons e-NoneStart', },
      { text: 'Intermediate', id: 'Intermediate', iconCss: 'e-event e-bpmn-icons e-InterruptingNone' },
      { text: 'NonInterruptingStart', id: 'NonInterruptingStart', iconCss: 'e-event e-bpmn-icons e-Noninterruptingstart' },
      { text: 'ThrowingIntermediate', id: 'ThrowingIntermediate', iconCss: 'e-event e-bpmn-icons e-ThrowingIntermediate' },
      {
        text: 'NonInterruptingIntermediate', id: 'NonInterruptingIntermediate',
        iconCss: 'e-event e-bpmn-icons e-NoninterruptingIntermediate'
      },
      { text: 'End', id: 'End', iconCss: 'e-event e-bpmn-icons e-NoneEnd' }]
    }, {
      text: 'Task Type', id: 'TaskType',
      items: [
        { text: 'None', id: 'TaskNone', iconCss: 'e-task e-bpmn-icons e-None' },
        { text: 'Service', id: 'Service', iconCss: 'e-task e-bpmn-icons e-ServiceTask' },
        { text: 'BusinessRule', id: 'BusinessRule', iconCss: 'e-task e-bpmn-icons e-BusinessRule' },
        { text: 'InstantiatingReceive', id: 'InstantiatingReceive', iconCss: 'e-task e-bpmn-icons e-InstantiatingReceive' },
        { text: 'Manual', id: 'Manual', iconCss: 'e-task e-bpmn-icons e-ManualCall' },
        { text: 'Receive', id: 'Receive', iconCss: 'e-task e-bpmn-icons e-InMessage' },
        { text: 'Script', id: 'Script', iconCss: 'e-task e-bpmn-icons e-ScriptCall' },
        { text: 'Send', id: 'Send', iconCss: 'e-task e-bpmn-icons e-OutMessage' },
        { text: 'User', id: 'User', iconCss: 'e-task e-bpmn-icons e-UserCall' },
      ]
    }, {
      text: 'GateWay', id: 'GateWay',
      iconCss: 'e-bpmn-icons e-Gateway', items: [
        { text: 'None', id: 'GatewayNone', iconCss: 'e-gate e-bpmn-icons e-None' },
        { text: 'Exclusive', iconCss: 'e-gate e-bpmn-icons e-ExclusiveGatewayWithMarker', id: 'Exclusive' },
        { text: 'Inclusive', iconCss: 'e-gate e-bpmn-icons e-InclusiveGateway', id: 'Inclusive' },
        { text: 'Parallel', iconCss: 'e-gate e-bpmn-icons e-ParallelGateway', id: 'GatewayParallel' },
        { text: 'Complex', iconCss: 'e-gate e-bpmn-icons e-ComplexGateway', id: 'Complex' },
        { text: 'EventBased', iconCss: 'e-gate e-bpmn-icons e-EventBasedGateway', id: 'EventBased' },
        { text: 'ExclusiveEventBased', iconCss: 'e-gate e-bpmn-icons e-ExclusiveEventBased', id: 'ExclusiveEventBased' },
        { text: 'ParallelEventBased', iconCss: 'e-gate e-bpmn-icons e-ParallelEventBasedGatewaytostart', id: 'ParallelEventBased' }
      ]
    },
  ],
  showCustomMenuOnly: true,
};

// ---------- Import and export notes ----------

function plural(count, singularText, pluralText) {
  return count + ' ' + (count === 1 ? singularText : pluralText);
}

// Plain-language text for the import codes; codes not listed use the library's own message.
const importNotes = {
  BoundaryEventNotAttached: {
    kind: 'Check', text: (count) => plural(count, 'boundary event is', 'boundary events are') +
      ' drawn in place but won’t move with the activity they’re attached to.'
  },
  NodeRepositioned: { kind: 'Check', text: (count) => plural(count, 'shape was', 'shapes were') + ' moved slightly to fit inside its lane.' },
  LaneMembershipConflict: {
    kind: 'Check', text: (count) => plural(count, 'shape is', 'shapes are') +
      ' drawn in a different lane from the one the file lists.'
  },
  DanglingReference: {
    kind: 'Check', text: (count) => plural(count, 'connection points', 'connections point') +
      ' to something that isn’t in the file, so it wasn’t drawn.'
  },
  FlattenedLane: {
    kind: 'Check', text: (count) => plural(count, 'nested lane is', 'nested lanes are') +
      ' shown as a top-level lane. The nesting is saved back.'
  },
  MissingDiagramInfo: {
    kind: 'Kept', text: (count) => plural(count, 'element belongs', 'elements belong') +
      ' to another diagram in the file. It isn’t shown here and is saved back unchanged.'
  },
  UnsupportedElement: {
    kind: 'Kept', text: (count) => plural(count, 'element has', 'elements have') +
      ' no Syncfusion shape. It’s kept and saved back unchanged.'
  },
  UnsupportedAttribute: {
    kind: 'Kept', text: (count) => plural(count, 'setting isn’t', 'settings aren’t') +
      ' editable here. They’re saved back unchanged.'
  },
  UnsupportedExtension: {
    kind: 'Kept', text: (count) => 'Vendor settings (' + plural(count, 'namespace', 'namespaces') +
      ') aren’t editable here. They’re saved back unchanged.'
  }
};

function groupNotes(diagnostics, forImport) {
  const rows = {};
  diagnostics.forEach((diagnostic) => {
    const known = forImport ? importNotes[diagnostic.code] : undefined;
    const kind = diagnostic.severity === 'Error' ? 'Error' : known ? known.kind : 'Check';
    const row = rows[diagnostic.code] || (rows[diagnostic.code] = { kind: kind, code: diagnostic.code, text: diagnostic.message, ids: [] });
    if (diagnostic.elementId && row.ids.indexOf(diagnostic.elementId) < 0) { row.ids.push(diagnostic.elementId); }
    const extension = diagnostic.namespace;
    if (extension && row.ids.indexOf(extension) < 0) { row.ids.push(extension); }
  });
  const order = ['Error', 'Check', 'Kept'];
  return Object.keys(rows).map((code) => {
    const row = rows[code];
    const known = forImport ? importNotes[code] : undefined;
    if (known) { row.text = known.text(Math.max(1, row.ids.length)); }
    return row;
  }).sort((first, second) => order.indexOf(first.kind) - order.indexOf(second.kind));
}

// The tool a file came from, read from its exporter attribute or its namespaces.
function sourceOf(xml) {
  const exporter = /\bexporter\s*=\s*"([^"]+)"/.exec(xml);
  if (exporter) { return exporter[1]; }
  const hints = [[/camunda\.org\/schema/, 'Camunda'], [/signavio\.com/, 'Signavio'], [/bizagi/i, 'Bizagi'],
    [/trisotech\.com/, 'Trisotech'], [/softwareag\.com|aris/i, 'ARIS'], [/boc-group\.com/, 'ADONIS']];
  const hit = hints.filter((hint) => hint[0].test(xml))[0];
  return hit ? hit[1] : 'BPMN 2.0';
}

// ---------- What the properties panel shows ----------

const taskTypes = ['None', 'User', 'Service', 'Manual', 'Script', 'BusinessRule', 'Send', 'Receive', 'InstantiatingReceive'];
const loopTypes = [{ text: 'None', value: 'None' }, { text: 'Standard', value: 'Standard' },
  { text: 'Parallel multi-instance', value: 'ParallelMultiInstance' }, { text: 'Sequential multi-instance', value: 'SequenceMultiInstance' }];
const eventTypes = [{ text: 'Start', value: 'Start' },
  { text: 'Start (non-interrupting)', value: 'NonInterruptingStart' }, { text: 'Intermediate catch', value: 'Intermediate' },
  { text: 'Intermediate (non-interrupting)', value: 'NonInterruptingIntermediate' },
  { text: 'Intermediate throw', value: 'ThrowingIntermediate' }, { text: 'End', value: 'End' }];
const triggers = ['None', 'Message', 'Timer', 'Conditional', 'Signal', 'Error', 'Escalation', 'Compensation', 'Cancel', 'Link',
  'Multiple', 'Parallel', 'Terminate'];
const gatewayTypes = [{ text: 'Exclusive', value: 'Exclusive' }, { text: 'Parallel', value: 'Parallel' },
  { text: 'Inclusive', value: 'Inclusive' }, { text: 'Complex', value: 'Complex' }, { text: 'Event-based', value: 'EventBased' },
  { text: 'Exclusive event-based', value: 'ExclusiveEventBased' }, { text: 'Parallel event-based', value: 'ParallelEventBased' }];
const sequenceTypes = [{ text: 'Normal', value: 'Normal' }, { text: 'Default', value: 'Default' },
  { text: 'Conditional', value: 'Conditional' }];

// Short property names are the keys of the preserved-node structure produced by the BPMN import, so they are kept as is.
// Lists what the import kept for an element that the diagram can't show: vendor attributes, documentation, conditions and extensions.
function keptFromImport(info) {
  const lines = [];
  const preserved = info && info.preserved;
  if (!preserved) { return lines; }
  const text = (node) => (node.c || []).map((child) => child.k === 't' ? child.v : text(child)).join('').trim();
  (preserved.a || []).forEach((attribute) => { lines.push((attribute[3] ? attribute[3] + ':' : '') + attribute[1] + ' = ' + attribute[2]); });
  (preserved.c || []).forEach((child) => {
    if (child.k !== 'e') { return; }
    if (child.ln === 'documentation') { lines.push('Documentation: ' + text(child)); } else if (child.ln === 'conditionExpression') {
      lines.push('Condition: ' + text(child));
    } else if (child.ln === 'extensionElements') {
      (child.c || []).filter((extensionNode) => extensionNode.k === 'e').forEach((extensionNode) => {
        const readAttribute = (name) =>
          ((extensionNode.a || []).filter((attribute) => attribute[1] === name)[0] || [])[2];
        const key = readAttribute('metaKey') || readAttribute('name');
        const value = readAttribute('metaValue') || readAttribute('value') || text(extensionNode);
        lines.push((extensionNode.p ? extensionNode.p + ':' : '') + extensionNode.ln + (key ? ' ' + key : '') + (value ? ' = ' + value : ''));
      });
    } else if (child.ln !== 'property') {
      lines.push((child.p ? child.p + ':' : 'bpmn:') + child.ln);
    }
  });
  return lines.slice(0, 8);
}

function describe(element) {
  const info = (element.addInfo || {}).bpmn || {};
  const base = {
    id: info.semanticId || element.id, isConnector: element instanceof Connector, kind: '', label: '',
    name: element.annotations && element.annotations.length ? element.annotations[0].content : '', kept: keptFromImport(info)
  };
  if (element instanceof Connector) {
    const connectorShape = element.shape || {};
    return {
      ...base, kind: 'Flow', label: (connectorShape.flow || 'Sequence') + ' flow', flow: connectorShape.flow || 'Sequence',
      sequence: connectorShape.sequence || 'Normal'
    };
  }
  if (element.shape.type === 'SwimLane') {
    const header = element.shape.header || {};
    return { ...base, kind: 'Pool', label: 'Pool', name: header.annotation ? header.annotation.content : '' };
  }
  const shape = element.shape;
  switch (shape.shape) {
  case 'Activity': {
    const isTask = shape.activity.activity === 'Task';
    const task = (isTask ? shape.activity.task : shape.activity.subProcess) || {};
    return {
      ...base, kind: isTask ? 'Task' : 'SubProcess',
      label: isTask ? (task.type && task.type !== 'None' ? task.type + ' task' : 'Task') : 'Sub-process',
      taskType: isTask ? task.type || 'None' : undefined, loop: task.loop || 'None', compensation: !!task.compensation
    };
  }
  case 'Event':
    return { ...base, kind: 'Event', label: 'Event', eventType: shape.event.event, trigger: shape.event.trigger || 'None' };
  case 'Gateway':
    return { ...base, kind: 'Gateway', label: 'Gateway', gatewayType: shape.gateway.type };
  case 'DataObject':
    return { ...base, kind: 'Data', label: 'Data object', collection: !!(shape.dataObject && shape.dataObject.collection) };
  case 'DataSource':
    return { ...base, kind: 'Data', label: 'Data store' };
  case 'TextAnnotation':
    return { ...base, kind: 'Artifact', label: 'Text annotation' };
  default:
    return { ...base, kind: 'Artifact', label: shape.shape || 'Shape' };
  }
}

function countShapes(currentDiagram) {
  const shapes = currentDiagram.nodes.filter((node) => !node.isLane && !node.isPhase && !node.isHeader && !node.isLaneHeader).length;
  return { shapes: shapes, flows: currentDiagram.connectors.filter((connector) => !connector.isBpmnAnnotationConnector).length };
}

// ---------- The sample ----------

export default {
  name: 'BpmnEditor',
  components: {
    'ejs-diagram': DiagramComponent,
    'ejs-symbolpalette': SymbolPaletteComponent,
    'ejs-button': ButtonComponent,
    'ejs-checkbox': CheckBoxComponent,
    'ejs-dropdownlist': DropDownListComponent,
    'ejs-textbox': TextBoxComponent,
    'ejs-dialog': DialogComponent
  },
  data() {
    return {
      palettes: palettes,
      symbolMargin: { left: 7, right: 7, top: 6, bottom: 26 },
      snapSettings: {
        constraints: SnapConstraints.ShowLines | SnapConstraints.SnapToLines, gridType: 'Dots',
        horizontalGridlines: { lineColor: '#d1d5db' }, verticalGridlines: { lineColor: '#d1d5db' }
      },
      contextMenuSettings: contextMenu,
      exampleItems: bpmnExamples.map((example) => ({ text: example.text, value: example.id })).concat([{ text: 'Blank diagram', value: 'blank' }]),
      listFields: { text: 'text', value: 'value' },
      taskTypes: taskTypes,
      loopTypes: loopTypes,
      eventTypes: eventTypes,
      triggers: triggers,
      gatewayTypes: gatewayTypes,
      sequenceTypes: sequenceTypes,
      reportButtons: [{ buttonModel: { content: 'Done', isPrimary: true }, click: () => { this.reportOpen = false; } }],
      selection: null,
      report: null,
      reportOpen: false,
      status: { tone: 'info', text: 'Opening example…' },
      zoom: 100,
      history: { undo: false, redo: false },
      tool: 'select',
      fileName: 'hotel-booking.bpmn',
      dirty: false,
      example: 'hotel'
    };
  },
  provide: {
    diagram: [BpmnDiagrams, UndoRedo, DiagramContextMenu, ImportAndExportBPMN, PrintAndExport],
    SymbolPalette: [BpmnDiagrams]
  },
  computed: {
    statusIconClass() {
      return this.status.tone === 'ok' ? 'e-circle-check' : this.status.tone === 'error' ? 'e-warning' : 'e-circle-info';
    },
    reportTone() {
      return this.report.rows.some((row) => row.kind === 'Error') ? 'error' : this.report.status === 'Partial' ? 'check' : 'ok';
    },
    reportSummary() {
      if (this.report.status === 'Partial') { return 'Some content couldn’t be brought in. It’s listed below.'; }
      if (this.report.rows.some((row) => row.kind === 'Error')) { return 'This didn’t complete.'; }
      return this.report.title === 'Import report' ? 'Nothing in the file was dropped.' : 'The file was written.';
    }
  },
  mounted() {
    diagram = this.$refs.diagramObject.ej2Instances;
    this.loadExample('hotel');
  },
  methods: {
    // A typed task draws its icon in the top-left corner; a centred two-line name would run into it, so the name sits a little lower.
    taskLabelBelowIcon(node) {
      const shape = node.shape;
      const typed = !!shape && shape.type === 'Bpmn' && shape.shape === 'Activity' && shape.activity && shape.activity.activity === 'Task' &&
        !!shape.activity.task && !!shape.activity.task.type && shape.activity.task.type !== 'None';
      const offset = typed && node.annotations && node.annotations.length ? node.annotations[0].offset || {} : null;
      if (offset && (offset.x === undefined || offset.x === 0.5) && (offset.y === undefined || offset.y === 0.5)) {
        node.annotations[0].offset = { x: 0.5, y: 0.6 };
      }
    },
    getConnectorDefaults(connector) {
      connector.type = 'Orthogonal';
    },
    getPaletteNodeDefaults(symbol) {
      symbol.style.strokeColor = '#374151';
    },
    getSymbolInfo(symbol) {
      return {
        fit: true, width: symbol.width || 50, height: symbol.height || 50,
        // BPMN symbols fill their tile, so the tile area is square and the labels are short.
        description: { text: symbol.addInfo.label, overflow: 'Ellipsis', wrap: 'NoWrap', fontSize: 10, color: '#374151', fontFamily: 'inherit' }
      };
    },
    refreshChrome() {
      this.zoom = Math.round(diagram.scrollSettings.currentZoom * 100);
      this.history = { undo: diagram.historyManager.canUndo, redo: diagram.historyManager.canRedo };
    },
    onHistoryChange() {
      this.refreshChrome();
      this.dirty = true;
    },
    onScrollChange() {
      this.zoom = Math.round(diagram.scrollSettings.currentZoom * 100);
    },
    async openBpmn(source, name, xmlText) {
      this.status = { tone: 'info', text: 'Opening ' + name + '…' };
      const result = await diagram.importFromBpmn(source);
      const text = xmlText !== undefined ? xmlText : typeof source === 'string' ? source : await source.text();
      const rows = groupNotes(result.diagnostics, true);
      const counts = countShapes(diagram);
      const checks = rows.filter((row) => row.kind !== 'Kept').length;
      this.report = {
        title: 'Import report', fileName: name, source: sourceOf(text), status: result.status, rows: rows,
        shapes: counts.shapes, flows: counts.flows
      };
      if (result.status === 'Failed' || result.status === 'Rejected') {
        const error = rows.filter((row) => row.kind === 'Error')[0];
        this.status = { tone: 'error', text: 'Couldn’t open ' + name + (error ? ': ' + error.text : '.'), file: name };
        return;
      }
      // Imported shapes skip getNodeDefaults, so the same label adjustment is applied here; it isn't an edit the user should undo.
      diagram.nodes.forEach((node) => this.taskLabelBelowIcon(node));
      diagram.dataBind();
      diagram.clearHistory();
      this.fileName = name;
      this.dirty = false;
      this.selection = null;
      diagram.fitToPage({ mode: 'Page', region: 'Content', margin: { left: 40, right: 40, top: 40, bottom: 40 }, canZoomIn: false });
      this.refreshChrome();
      const lost = result.status === 'Partial';
      this.status = {
        tone: checks ? 'check' : 'ok', file: name,
        text: (lost ? 'Opened with gaps' : 'Opened, nothing lost') + (checks ? ' · ' + plural(checks, 'thing', 'things') + ' to check' : '')
      };
      if (lost || rows.some((row) => row.kind === 'Error')) { this.reportOpen = true; }
    },
    loadExample(id) {
      this.example = id;
      if (id === 'blank') {
        diagram.clear();
        this.fileName = 'diagram.bpmn';
        this.report = null;
        this.selection = null;
        this.status = { tone: 'info', text: 'New diagram' };
        this.refreshChrome();
        return;
      }
      const selectedExample = bpmnExamples.filter((example) => example.id === id)[0];
      if (id === 'hotel') {
        diagram.clear();
        diagram.addElements(hotelBookingNodes);
        diagram.addElements(hotelBookingConnectors);
        diagram.nodes.forEach((node) => this.taskLabelBelowIcon(node));
        diagram.dataBind();
        diagram.clearHistory();
        this.fileName = selectedExample.fileName;
        this.report = {
          title: 'Diagram data', fileName: selectedExample.fileName, source: 'Syncfusion nodes and connectors', status: 'Full',
          rows: [], shapes: hotelBookingNodes.length, flows: hotelBookingConnectors.length
        };
        this.dirty = false;
        this.selection = null;
        diagram.fitToPage({ mode: 'Page', region: 'Content', margin: { left: 40, right: 40, top: 40, bottom: 40 }, canZoomIn: false });
        this.refreshChrome();
        this.status = { tone: 'ok', text: 'Loaded ' + selectedExample.text, file: selectedExample.fileName };
        return;
      }
      this.openBpmn(selectedExample.xml, selectedExample.fileName, selectedExample.xml);
    },
    onExampleChange(args) {
      if (args.isInteracted && args.value) { this.loadExample(args.value); }
    },
    onFileChosen(file) {
      if (!file) { return; }
      this.example = null;
      this.openBpmn(file, file.name);
    },
    openFileDialog() {
      // The Open button is the only file picker; the input behind it is created on demand and never added to the page.
      const filePicker = document.createElement('input');
      filePicker.type = 'file';
      filePicker.accept = '.bpmn,.xml';
      filePicker.onchange = () => { if (filePicker.files && filePicker.files[0]) { this.onFileChosen(filePicker.files[0]); } };
      filePicker.click();
    },
    async saveBpmn() {
      const result = await diagram.exportToBpmn({ mode: 'Download', fileName: this.fileName });
      const rows = groupNotes(result.diagnostics, false);
      const counts = countShapes(diagram);
      this.report = {
        title: 'Save report', fileName: this.fileName, source: 'BPMN 2.0', status: result.status, rows: rows, shapes: counts.shapes,
        flows: counts.flows
      };
      if (result.status === 'Failed' || result.status === 'Rejected') {
        this.status = { tone: 'error', text: 'Couldn’t save. ' + (rows[0] ? rows[0].text : ''), file: this.fileName };
        return;
      }
      this.dirty = false;
      this.status = {
        tone: rows.length ? 'check' : 'ok', file: this.fileName,
        text: 'Saved' + (rows.length ? ' · ' + plural(rows.length, 'note', 'notes') : '')
      };
    },
    undo() {
      diagram.undo();
      this.refreshChrome();
    },
    redo() {
      diagram.redo();
      this.refreshChrome();
    },
    selectTool() {
      diagram.tool = DiagramTools.Default;
      this.tool = 'select';
    },
    panTool() {
      diagram.tool = DiagramTools.ZoomPan;
      this.tool = 'pan';
    },
    zoomOut() {
      diagram.zoomTo({ type: 'ZoomOut', zoomFactor: 0.2 });
      this.refreshChrome();
    },
    zoomIn() {
      diagram.zoomTo({ type: 'ZoomIn', zoomFactor: 0.2 });
      this.refreshChrome();
    },
    fitDiagram() {
      diagram.fitToPage({ mode: 'Page', region: 'Content', margin: { left: 40, right: 40, top: 40, bottom: 40 } });
      this.refreshChrome();
    },
    // ----- selection -----
    onSelectionChange(args) {
      if (args.state !== 'Changed') { return; }
      const nodes = diagram.selectedItems.nodes;
      const connectors = diagram.selectedItems.connectors;
      const single = nodes.length + connectors.length === 1 ? (nodes[0] || connectors[0]) : null;
      this.selection = single ? describe(single) : null;
    },
    contextMenuClick(args) {
      const currentDiagram = diagram;
      if (currentDiagram.selectedItems.nodes.length > 0) {
        let bpmnShape = currentDiagram.selectedItems.nodes[0].shape;
        if (args.item.iconCss) {
          if (args.item.iconCss.indexOf('e-adhocs') > -1) {
            bpmnShape.activity.subProcess.adhoc = args.item.id === 'AdhocNone' ? false : true;
          }
          if (args.item.iconCss.indexOf('e-event') > -1) {
            bpmnShape.event.event = (args.item.id);
          }
          if (args.item.iconCss.indexOf('e-trigger') > -1) {
            bpmnShape.event.trigger = (args.item.text);
          }
          if (args.item.iconCss.indexOf('e-loop') > -1) {
            let loop = (args.item.id === 'LoopNone') ? 'None' : args.item.id;
            if (bpmnShape.activity.activity === 'Task') {
              bpmnShape.activity.task.loop = loop;
            }
            if (bpmnShape.activity.activity === 'SubProcess') {
              bpmnShape.activity.subProcess.loop = loop;
            }
          }
          if (args.item.iconCss.indexOf('e-compensation') > -1) {
            let compensation = (args.item.id === 'CompensationNone') ? false : true;
            if (bpmnShape.activity.activity === 'Task') {
              bpmnShape.activity.task.compensation = compensation;
            }
            if (bpmnShape.activity.activity === 'SubProcess') {
              bpmnShape.activity.subProcess.compensation = compensation;
            }
          }
          if (args.item.iconCss.indexOf('e-call') > -1) {
            let compensation = (args.item.id === 'CallNone') ? false : true;
            if (bpmnShape.activity.activity === 'Task') {
              bpmnShape.activity.task.call = compensation;
            }
          }
          if (args.item.iconCss.indexOf('e-boundry') > -1) {
            let call = args.item.id;
            if (args.item.id !== 'Default') {
              call = (args.item.id === 'BoundryEvent') ? 'Event' : 'Call';
            }
            bpmnShape.activity.subProcess.boundary = call;
          }
          if (args.item.iconCss.indexOf('e-data') > -1) {
            let call = args.item.id === 'DataObjectNone' ? 'None' : args.item.id;
            bpmnShape.dataObject.type = call;
          }
          if (args.item.iconCss.indexOf('e-collection') > -1) {
            let call = (args.item.id === 'Collectioncollection') ? true : false;
            bpmnShape.dataObject.collection = call;
          }
          if (args.item.iconCss.indexOf('e-task') > -1) {
            let task = args.item.id === 'TaskNone' ? 'None' : args.item.id;
            if (bpmnShape.activity.activity === 'Task') {
              bpmnShape.activity.task.type = task;
            }
          }
          if (args.item.iconCss.indexOf('e-gate') > -1) {
            let task = args.item.id.replace('Gateway', '');
            if (bpmnShape.shape === 'Gateway') {
              bpmnShape.gateway.type = task;
            }
          }
        }
        if (args.item.id === 'CollapsedSubProcess' || args.item.id === 'ExpandedSubProcess') {
          if (args.item.id === 'ExpandedSubProcess') {
            bpmnShape.activity.activity = 'SubProcess';
            bpmnShape.activity.subProcess.collapsed = false;
          } else {
            bpmnShape.activity.activity = 'SubProcess';
            bpmnShape.activity.subProcess.collapsed = true;
          }
        }
        currentDiagram.dataBind();
      }
    },
    contextMenuOpen(args) {
      const currentDiagram = diagram;
      let hiddenId = [];
      if (args.element.className !== 'e-menu-parent e-ul ') {
        hiddenId = ['Adhoc', 'Loop', 'taskCompensation', 'Activity-Type', 'Boundry', 'DataObject',
          'collection', 'DeftCall', 'TriggerResult', 'EventType', 'TaskType', 'GateWay'];
      }

      // Check if nodes are selected
      if (currentDiagram.selectedItems.nodes.length) {
        for (let item of args.items) {
          let bpmnShape = currentDiagram.selectedItems.nodes[0].shape;
          if (bpmnShape.shape !== 'DataObject' && bpmnShape.shape !== 'Gateway') {
            if (item.text === 'Ad-Hoc') {
              if (bpmnShape.activity.activity === 'SubProcess') {
                hiddenId.splice(hiddenId.indexOf(item.id), 1);
              }
            }
            if (item.text === 'Loop' || item.text === 'Compensation' || item.text === 'Activity-Type') {
              if (bpmnShape.shape === 'Activity') {
                hiddenId.splice(hiddenId.indexOf(item.id), 1);
              }
            }
            if (item.text === 'Boundry') {
              if (bpmnShape.activity.activity === 'SubProcess') {
                hiddenId.splice(hiddenId.indexOf(item.id), 1);
              }
            }
          }
          if (item.text === 'Data Object') {
            if (bpmnShape.shape === 'DataObject') {
              hiddenId.splice(hiddenId.indexOf(item.id), 1);
            }
          }
          if (item.text === 'Collection') {
            if (bpmnShape.shape === 'DataObject') {
              hiddenId.splice(hiddenId.indexOf(item.id), 1);
            }
          }
          if (item.text === 'Call') {
            if (bpmnShape.shape === 'Activity' && bpmnShape.activity.activity === 'Task') {
              hiddenId.splice(hiddenId.indexOf(item.id), 1);
            }
          }
          if (item.text === 'Trigger Result') {
            if ((bpmnShape.shape === 'Event')) {
              hiddenId.splice(hiddenId.indexOf(item.id), 1);
            }
          }
          if (item.text === 'Event Type') {
            if ((bpmnShape.shape === 'Event')) {
              hiddenId.splice(hiddenId.indexOf(item.id), 1);
            }
          }
          if (item.text === 'Task Type') {
            if ((bpmnShape.shape === 'Activity')
              && (bpmnShape.activity.activity === 'Task')) {
              hiddenId.splice(hiddenId.indexOf(item.id), 1);
            }
          }
          if (item.text === 'GateWay') {
            if ((bpmnShape.shape === 'Gateway')) {
              hiddenId.splice(hiddenId.indexOf(item.id), 1);
            }
          }
          if (args.parentItem && args.parentItem.id === 'TriggerResult' && bpmnShape.shape === 'Event') {

            if (item.text !== 'None' && (item.text === bpmnShape.event.event || item.text === bpmnShape.event.trigger)) {
              hiddenId.push(item.id);
            }
            if (bpmnShape.event.event === 'Start') {
              if (item.text === 'Cancel' || item.text === 'Terminate' || item.text === 'Link') {
                hiddenId.push(item.id);
              }
            }
            if (bpmnShape.event.event === 'NonInterruptingStart' || item.text === 'Link') {
              if (item.text === 'Cancel' || item.text === 'Terminate' || item.text === 'Compensation' ||
                item.text === 'Error' || item.text === 'None') {
                hiddenId.push(item.id);
              }
            }
            if (bpmnShape.event.event === 'Intermediate') {
              if (item.text === 'Terminate') {
                hiddenId.push(item.id);
              }
            }
            if (bpmnShape.event.event === 'NonInterruptingIntermediate') {
              if (item.text === 'Cancel' || item.text === 'Terminate' || item.text === 'Compensation' ||
                item.text === 'Error' || item.text === 'None' || item.text === 'Link') {
                hiddenId.push(item.id);
              }
            }
            if (bpmnShape.event.event === 'ThrowingIntermediate') {
              if (item.text === 'Cancel' || item.text === 'Terminate' || item.text === 'Timer' || item.text === 'Error' ||
                item.text === 'None' || item.text === 'Pareller' || item.text === 'Conditional') {
                hiddenId.push(item.id);
              }
            }
            if (bpmnShape.event.event === 'End') {
              if (item.text === 'Parallel' || item.text === 'Timer' || item.text === 'Conditional' || item.text === 'Link') {
                hiddenId.push(item.id);
              }
            }
          }
          if (args.parentItem && args.parentItem.id === 'EventType' && bpmnShape.shape === 'Event') {
            if (item.text === bpmnShape.event.event) {
              hiddenId.push(item.id);
            }
          }
        }
      }
      args.hiddenItems = hiddenId;
    },
    // ----- properties panel edits -----
    selected() {
      return diagram.selectedItems.nodes[0] || diagram.selectedItems.connectors[0];
    },
    update(change) {
      const element = this.selected();
      if (!element) { return; }
      change(element);
      diagram.dataBind();
      this.selection = describe(element);
    },
    setShape(patch) {
      this.update((element) => { patch(element.shape); });
    },
    onNameChange(args) {
      const value = args.value;
      this.update((element) => {
        if (element instanceof Node && element.shape.type === 'SwimLane') {
          element.shape.header.annotation.content = value;
        } else if (element.annotations && element.annotations.length) {
          element.annotations[0].content = value;
        } else if (value) {
          diagram.addLabels(element, [{ content: value }]);
        }
      });
    },
    onTaskTypeChange(args) {
      this.setShape((shape) => { shape.activity.task.type = args.value; });
    },
    onLoopChange(args) {
      this.setShape((shape) => { (shape.activity.activity === 'Task' ? shape.activity.task : shape.activity.subProcess).loop = args.value; });
    },
    onCompensationChange(args) {
      this.setShape((shape) => {
        (shape.activity.activity === 'Task' ? shape.activity.task : shape.activity.subProcess).compensation = args.checked;
      });
    },
    onEventTypeChange(args) {
      this.setShape((shape) => { shape.event.event = args.value; });
    },
    onTriggerChange(args) {
      this.setShape((shape) => { shape.event.trigger = args.value; });
    },
    onGatewayTypeChange(args) {
      this.setShape((shape) => { shape.gateway.type = args.value; });
    },
    onCollectionChange(args) {
      this.setShape((shape) => { shape.dataObject.collection = args.checked; });
    },
    onSequenceChange(args) {
      this.update((element) => { element.shape.sequence = args.value; });
    },
    // ----- dropping a .bpmn file onto the canvas -----
    onCanvasDragOver(event) {
      if (event.dataTransfer.types.indexOf('Files') >= 0) { event.preventDefault(); }
    },
    onCanvasDrop(event) {
      const file = event.dataTransfer.files && event.dataTransfer.files[0];
      if (file && /\.(bpmn|xml)$/i.test(file.name)) {
        event.preventDefault();
        this.onFileChosen(file);
      }
    },
    // ----- import and export report -----
    closeReport() {
      this.reportOpen = false;
    },
    showElement(semanticId) {
      const info = (diagram.addInfo || {}).bpmn || {};
      const target = diagram.nameTable[(info.idMap && info.idMap[semanticId]) || 'bpmnI_' + semanticId] || diagram.nameTable[semanticId];
      if (!target) { return; }
      this.reportOpen = false;
      diagram.select([target]);
      diagram.bringIntoView(target.wrapper.bounds);
    }
  }
};
</script>
