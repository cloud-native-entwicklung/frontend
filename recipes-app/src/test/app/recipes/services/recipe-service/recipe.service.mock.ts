import {jest} from '@jest/globals';
import {EMPTY, of} from "rxjs";
import {Recipe, RecipeDraft, RecipeUpdate} from "../../../../../app/recipes/models/recipe.model";
import {RecipeService} from "../../../../../app/recipes/services/recipe-service/recipe.service";

/**
 * Erstellt einen typsicheren Mock für den RecipeService.
 * Durch die Verwendung von Mocked<RecipeService> wird sichergestellt,
 * dass alle Methoden des Services vorhanden sind und die korrekten Signaturen haben.
 */
export function createRecipeServiceMock(...initialRecipes: Recipe[]) {

  let recipes: Recipe[] = [...initialRecipes];

  return {
    getAllRecipes: jest.fn<any>().mockImplementation(() => of([...recipes])),
    getRecipe: jest.fn<any>().mockImplementation((id: Recipe['id']) => {
      const recipe = recipes.find((r) => r.id === id);
      return recipe ? of(recipe) : EMPTY;
    }),
    createRecipe: jest.fn<any>().mockImplementation((recipeDraft: RecipeDraft) => {
      const newRecipe: Recipe = {
        ...recipeDraft,
        id: crypto.randomUUID(),
        lastEdited: new Date(),
      };
      recipes.push(newRecipe);
      return of(newRecipe);
    }),
    updateRecipe: jest.fn<any>().mockImplementation((recipeUpdate: RecipeUpdate) => {
      const index = recipes.findIndex((r) => r.id === recipeUpdate.id);
      if (index !== -1) {
        const updatedRecipe: Recipe = {
          ...recipes[index],
          ...recipeUpdate,
          lastEdited: new Date(),
        };
        recipes[index] = updatedRecipe;
        return of(updatedRecipe);
      }
      return EMPTY;
    }),
    deleteRecipe: jest.fn<any>().mockImplementation((recipeId: Recipe['id']) => {
      recipes = recipes.filter((r) => r.id !== recipeId);
      return of(undefined);
    }),
  } as unknown as jest.Mocked<RecipeService>;
}
