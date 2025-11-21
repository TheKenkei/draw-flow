import { JsonPipe } from '@angular/common';
import { Block } from './block/block';
import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';
import {
  NgDrawFlowComponent,
  DfDataModel,
  DfConnectionPoint,
  NgDrawFlowStoreService,
} from '@ng-draw-flow/core';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, JsonPipe, FormsModule, ReactiveFormsModule, NgDrawFlowComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  readonly #service = inject(NgDrawFlowStoreService);
  protected readonly selected = computed(() => this.#service.selectedNode());

  protected readonly control = signal<DfDataModel>({
    nodes: [
      {
        id: 'node-1',
        data: { type: Block.type, text: 'This base node' },
        position: { x: 0, y: 0 },
        startNode: true,
      },
      {
        id: 'node-2',
        data: { type: Block.type, text: 'This child node 1' },
        position: { x: 250, y: 50 },
      },
      {
        id: 'node-3',
        data: { type: Block.type, text: 'This child node 2' },
        position: { x: 250, y: -50 },
      },
      {
        id: 'node-4',
        data: { type: Block.type, text: 'This child node 3' },
        position: { x: 500, y: 0 },
        endNode: true,
      },
    ],
    connections: [
      {
        source: {
          nodeId: 'node-1',
          connectorType: DfConnectionPoint.Output,
          connectorId: 'node-1-output-1',
        },
        target: {
          nodeId: 'node-2',
          connectorType: DfConnectionPoint.Input,
          connectorId: 'node-2-input-1',
        },
      },
      {
        source: {
          nodeId: 'node-1',
          connectorType: DfConnectionPoint.Output,
          connectorId: 'node-1-output-1',
        },
        target: {
          nodeId: 'node-3',
          connectorType: DfConnectionPoint.Input,
          connectorId: 'node-3-input-1',
        },
      },
      {
        source: {
          nodeId: 'node-2',
          connectorType: DfConnectionPoint.Output,
          connectorId: 'node-2-output-1',
        },
        target: {
          nodeId: 'node-4',
          connectorType: DfConnectionPoint.Input,
          connectorId: 'node-4-input-1',
        },
      },
      {
        source: {
          nodeId: 'node-3',
          connectorType: DfConnectionPoint.Output,
          connectorId: 'node-3-output-1',
        },
        target: {
          nodeId: 'node-4',
          connectorType: DfConnectionPoint.Input,
          connectorId: 'node-4-input-1',
        },
      },
    ],
  });

  onClearSelected() {
    this.#service.clearSelectedNode();
  }
}
