import { Route, Routes } from '@angular/router';
import { FORM_STEP_DATA, FormStepData } from './form-step-data';

type StepRoute = {
  path: Route['path'];
  title: string;
  adUrl?: string;
  loadComponent: Route['loadComponent'];
};

type DefaultStepData = {
  adUrl: string;
};

export function buildFormStepRoutes(
  steps: StepRoute[],
  defaultData?: Partial<DefaultStepData>
): Routes {
  return steps.map(({ adUrl, ...route }, stepIndex) => ({
    ...route,
    providers: [
      {
        provide: FORM_STEP_DATA,
        useValue: {
          title: route.title,
          adUrl: adUrl ?? defaultData?.adUrl,
          stepIndex,
          stepCount: steps.length,
        } satisfies FormStepData,
      },
    ],
  }));
}
