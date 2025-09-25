import { PercentPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FORM_STEP_DATA } from './form-step-data';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-form-step',
  imports: [RouterLink, PercentPipe],
  styles: `
    :host {
      display: grid;
      align-items: start;
      grid-template-columns: 1fr auto;
      grid-template-rows: auto auto 1fr;
      inline-size: 80vw;

      aside {
        grid-area: 1 / 2 / span 3;
      }
    }
  `,
  template: `
    <h2>{{ data.title }}</h2>

    <progress [value]="progress">{{ progress | percent }}</progress>

    <aside>
      @if (data.adUrl; as url) {
      <img [src]="url" />
      }
    </aside>

    <main>
      <ng-content />

      <button routerLink="/">Fermer</button>
    </main>
  `,
})
export class FormStep {
  protected readonly data = inject(FORM_STEP_DATA);

  protected readonly progress = this.data.stepIndex / this.data.stepCount;
}
