import {FormArray, FormControl, FormGroup} from "@angular/forms";
import {IngredientUnit} from "../../../models/ingredient-unit.model";
import {Difficulty} from "../../../models/difficulty.model";

export interface IngredientForm {
  name: FormControl<string>;
  unit: FormControl<IngredientUnit>;
  quantity: FormControl<number>;
}

export interface RecipeForm {
  name: FormControl<string>;
  servings: FormControl<number>;
  duration: FormControl<number>;
  difficulty: FormControl<Difficulty>;
  ingredients: FormArray<FormGroup<IngredientForm>>;
  preparation: FormControl<string>;
}

export const difficultyOptions = [
  {
    value: Difficulty.EASY,
    label: 'einfach',
  },
  {
    value: Difficulty.MEDIUM,
    label: 'mittel',
  },
  {
    value: Difficulty.HARD,
    label: 'schwer',
  },
];
export const ingredientUnitOptions = [
  {
    value: IngredientUnit.PIECES,
    label: 'Stück',
  },
  {
    value: IngredientUnit.GRAMS,
    label: 'Gramm (g)',
  },
  {
    value: IngredientUnit.KILOGRAMS,
    label: 'Kilogramm (kg)',
  },
  {
    value: IngredientUnit.MILLILITERS,
    label: 'Milliliter (ml)',
  },
  {
    value: IngredientUnit.LITERS,
    label: 'Liter (l)',
  },
  {
    value: IngredientUnit.TEASPOONS,
    label: 'Teelöffel (TL)',
  },
  {
    value: IngredientUnit.TABLESPOONS,
    label: 'Esslöffel (EL)',
  },
  {
    value: IngredientUnit.CUPS,
    label: 'Tasse(n)',
  },
  {
    value: IngredientUnit.CLOVES,
    label: 'Zehe(n)',
  },
  {
    value: IngredientUnit.PINCHES,
    label: 'Prise(n)',
  },
  {
    value: IngredientUnit.PACKAGES,
    label: 'Packung(en)',
  },
  {
    value: IngredientUnit.CANS,
    label: 'Dose(n)',
  },
  {
    value: IngredientUnit.BOTTLES,
    label: 'Flasche(n)',
  },
  {
    value: IngredientUnit.SLICES,
    label: 'Scheibe(n)',
  },
  {
    value: IngredientUnit.SPRIGS,
    label: 'Zweig(e)',
  },
  {
    value: IngredientUnit.STALKS,
    label: 'Stange(n)',
  },
  {
    value: IngredientUnit.CUBES,
    label: 'Würfel',
  },
];

