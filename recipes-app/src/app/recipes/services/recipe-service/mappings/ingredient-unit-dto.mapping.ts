import {IngredientUnit} from "../../../models/ingredient-unit.model";
import {IngredientUnitDto} from "../models/ingredient-unit-dto.model";

export function mapIngredientUnitDtoToIngredientUnit(unitDto: IngredientUnitDto): IngredientUnit {
  switch (unitDto) {
    case 'pieces':
      return IngredientUnit.PIECES;
    case 'grams':
      return IngredientUnit.GRAMS;
    case 'kilograms':
      return IngredientUnit.KILOGRAMS;
    case 'milliliters':
      return IngredientUnit.MILLILITERS;
    case 'liters':
      return IngredientUnit.LITERS;
    case 'teaspoons':
      return IngredientUnit.TEASPOONS;
    case 'tablespoons':
      return IngredientUnit.TABLESPOONS;
    case 'cups':
      return IngredientUnit.CUPS;
    case 'cloves':
      return IngredientUnit.CLOVES;
    case 'pinches':
      return IngredientUnit.PINCHES;
    case 'packages':
      return IngredientUnit.PACKAGES;
    case 'cans':
      return IngredientUnit.CANS;
    case 'bottles':
      return IngredientUnit.BOTTLES;
    case 'slices':
      return IngredientUnit.SLICES;
    case 'sprigs':
      return IngredientUnit.SPRIGS;
    case 'stalks':
      return IngredientUnit.STALKS;
    case 'cubes':
      return IngredientUnit.CUBES;
    default:
      throw new Error(`Unknown ingredient unit: ${unitDto}`);
  }
}
