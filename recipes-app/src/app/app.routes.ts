import {Routes} from '@angular/router';
import {RecipeListComponent} from './recipes/components/recipe-list/recipe-list.component';
import {RecipeDetailComponent} from './recipes/components/recipe-detail/recipe-detail.component';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'recipes',
    pathMatch: 'full',
  },
  {
    path: 'recipes',
    component: RecipeListComponent,
    title: 'Recipe List',
  },
  {
    path: 'recipes/:recipeId',
    component: RecipeDetailComponent,
    title: 'Recipe Detail',
  }
];
