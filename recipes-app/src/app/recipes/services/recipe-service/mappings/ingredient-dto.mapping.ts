import {IngredientDto} from "../models/ingredient-dto.model";
import {Ingredient} from "../../../models/ingredient.model";
import {mapIngredientUnitDtoToIngredientUnit} from "./ingredient-unit-dto.mapping";

export function mapIngredientDtoToIngredient(ingredientDto: IngredientDto): Ingredient {
  return {
    name: ingredientDto.name,
    quantity: ingredientDto.quantity,
    unit: mapIngredientUnitDtoToIngredientUnit(ingredientDto.unit)
  };
}
