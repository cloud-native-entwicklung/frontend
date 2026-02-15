import {inject, Injectable} from '@angular/core';
import {Recipe} from '../../models/recipe.model';
import {map, Observable} from "rxjs";
import {mapRecipeDtoToRecipe} from "./mappings/recipe-dto.mapping";
import {HttpClient} from "@angular/common/http";
import {RecipeDto} from "./models/recipe-dto.model";

@Injectable({
  providedIn: 'root'
})
export class RecipeService {
  private readonly httpClient = inject(HttpClient);

  public getAllRecipes(): Observable<Recipe[]> {
    return this.httpClient
      .get<RecipeDto[]>('http://localhost:3000/recipes')
      .pipe(
        map(arr => arr.map(mapRecipeDtoToRecipe)),
      );
  }
}
