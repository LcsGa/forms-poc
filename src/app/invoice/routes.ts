import { buildFormStepRoutes } from '../form-step';

const routes = buildFormStepRoutes(
  [
    {
      path: 'account-creation',
      title: 'Création de compte',
      loadComponent: () => import('./account-creation-page'),
    },
    {
      path: 'plan-selection',
      title: "Choix de la formule d'abonnement",
      adUrl:
        'https://images.unsplash.com/photo-1758565811430-3423f31396f9?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw0fHx8ZW58MHx8fHx8',
      loadComponent: () => import('./billing-info-page'),
    },
    {
      path: 'billing-info',
      title: 'Informations de facturation',
      loadComponent: () => import('./plan-selection-page'),
    },
  ],
  {
    adUrl:
      'https://images.unsplash.com/photo-1758654307777-58463b34b4df?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHwzfHx8ZW58MHx8fHx8',
  }
);

export default routes;
