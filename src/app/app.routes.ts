import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'chefs', pathMatch: 'full' },
  {
    path: 'chefs',
    loadChildren: () => import('./features/routes/chef.routes').then((m) => m.chefRoutes),
  },
  {
    path: 'recipes',
    loadChildren: () => import('./features/routes/recipe.routes').then((m) => m.recipeRoutes),
  },
];
