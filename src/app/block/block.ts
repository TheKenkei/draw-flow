import { ChangeDetectionStrategy, Component, effect, inject } from '@angular/core';
import { NgIf } from '@angular/common';
import {
  DfInputComponent,
  DfOutputComponent,
  DrawFlowBaseNode,
  NgDrawFlowStoreService,
} from '@ng-draw-flow/core';
@Component({
  selector: 'block',
  templateUrl: './block.html',
  styleUrl: './block.css',
  imports: [NgIf, DfInputComponent, DfOutputComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Block extends DrawFlowBaseNode {
  readonly #service = inject(NgDrawFlowStoreService);
  public static readonly type = 'block';

  public readonly updateSelected = effect(() => {
    if (this.#service.selectedNode()?.data['text'] === this.model['text']) {
      this.selected = true;
    } else {
      this.selected = false;
    }
  });
}
