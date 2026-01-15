import {Difficulty} from "./difficulty.model";
import {Ingredient} from "./ingredient.model";

export interface Recipe {
  id: string;
  name: string;
  /** URL des Rezeptbildes, absolut oder relativ. */
  img?: string;
  servings: number;
  lastEdited: Date;
  /** Zubereitungszeit in Minuten. */
  duration: number;
  difficulty: Difficulty;
  ingredients: Ingredient[];
  preparation: string;
}
