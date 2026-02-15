import {Recipe} from "../../../models/recipe.model";
import {RecipeDto} from "../models/recipe-dto.model";
import {mapDifficultyDtoToDifficulty} from "./difficulty-dto.mapping";
import {mapIngredientDtoToIngredient} from "./ingredient-dto.mapping";

export function mapRecipeDtoToRecipe(recipeDto: RecipeDto): Recipe {
  return {
    id: recipeDto.id,
    name: recipeDto.name,
    img: recipeDto.img,
    servings: recipeDto.servings,
    lastEdited: new Date(recipeDto.lastEdited),
    duration: recipeDto.duration,
    difficulty: mapDifficultyDtoToDifficulty(recipeDto.difficulty),
    ingredients: recipeDto.ingredients.map(mapIngredientDtoToIngredient),
    preparation: recipeDto.preparation
  }
}
