import { Component } from '@angular/core';
import { FormStep } from '../form-step';

@Component({
  imports: [FormStep],
  selector: 'app-plan-selection',
  template: `<app-form-step> mon super contenu de choix de formule </app-form-step>`,
})
export default class PlanSelection {}
