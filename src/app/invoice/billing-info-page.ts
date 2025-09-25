import { Component } from '@angular/core';
import { FormStep } from '../form-step';

@Component({
  imports: [FormStep],
  selector: 'app-billing-info',
  template: `<app-form-step> mon super d'infos de factu </app-form-step>`,
})
export default class BillingInfo {}
