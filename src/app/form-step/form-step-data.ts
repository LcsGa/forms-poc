import { InjectionToken } from '@angular/core';

export type FormStepData = {
  title: string;
  adUrl?: string;
  stepIndex: number;
  stepCount: number;
};

export const FORM_STEP_DATA = new InjectionToken<FormStepData>('FormStepData');
