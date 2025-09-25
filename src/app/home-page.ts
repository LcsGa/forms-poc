import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  template: `
    <h2>home</h2>

    <ul>
      <li>
        <a [routerLink]="['', { outlets: { dialog: ['invoice', 'account-creation'] } }]">
          1st step
        </a>
      </li>
      <li>
        <a [routerLink]="['', { outlets: { dialog: ['invoice', 'plan-selection'] } }]">2nd step</a>
      </li>
      <li>
        <a [routerLink]="['', { outlets: { dialog: ['invoice', 'billing-info'] } }]">3rd step</a>
      </li>
    </ul>
  `,
})
export default class HomePage {}
