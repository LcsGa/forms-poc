import { Component } from '@angular/core';
import { FormStep } from '../form-step';

@Component({
  imports: [FormStep],
  selector: 'app-account-creation',
  template: `<app-form-step> mon super contenu de création de compte </app-form-step>`,
})
export default class AccountCreation {}
