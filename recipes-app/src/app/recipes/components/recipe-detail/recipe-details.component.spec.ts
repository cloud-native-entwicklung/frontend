import {createRoutingFactory, SpectatorRouting} from "@ngneat/spectator/jest";
import {routes} from "../../../app.routes";
import {provideLocationMocks} from "@angular/common/testing";
import {RecipeDetailComponent} from "./recipe-detail.component";
import {RecipeService} from "../../services/recipe-service/recipe.service";
import {createRecipeServiceMock} from "../../../../test/app";
import {MatDialog, MatDialogRef} from "@angular/material/dialog";
import {of} from "rxjs";
import {Location} from "@angular/common";
import {UrlSegment} from "@angular/router";
import {Recipe} from "../../models/recipe.model";
import {Difficulty} from "../../models/difficulty.model";
import {IngredientUnit} from "../../models/ingredient-unit.model";

describe(RecipeDetailComponent.name, () => {

  let spectator: SpectatorRouting<RecipeDetailComponent>;

  const TEST_RECIPE: Recipe = {
    id: '1',
    name: 'Pizza',
    img: '/recipe_pictures/pizza.jpg',
    servings: 4,
    duration: 30,
    difficulty: Difficulty.MEDIUM,
    ingredients: [
      {
        unit: IngredientUnit.GRAMS,
        quantity: 200,
        name: 'Weizenmehl Type 550',
      }
    ],
    preparation: 'Backen...',
    lastEdited: new Date(),
  };

  const createComponent = createRoutingFactory({
    component: RecipeDetailComponent,
    stubsEnabled: false,
    routes: [...routes],
    providers: [
      provideLocationMocks(),
      {
        provide: RecipeService,
        useValue: createRecipeServiceMock(TEST_RECIPE)
      },
      MatDialog
    ]
  });

  beforeEach(() => {
    spectator = createComponent({
      props: {
        recipeId: TEST_RECIPE.id,
      },
      detectChanges: false
    });
    spectator
      .setRouteUrl([new UrlSegment('recipes', {recipeId: TEST_RECIPE.id})]);
    spectator.detectChanges();
  });

  it('should create the component', () => {
    expect(spectator.component)
      .toBeTruthy();
  });

  it('should call getRecipe from RecipeService', () => {
    const recipeServiceSpy = jest
      .spyOn(spectator.inject(RecipeService), 'getRecipe');
    expect(recipeServiceSpy)
      .toHaveBeenCalledTimes(1);
    expect(recipeServiceSpy)
      .toHaveBeenCalledWith(TEST_RECIPE.id);
  });

  it('should call deleteRecipe from RecipeService', () => {
    jest
      .spyOn(spectator.inject(MatDialog), 'open')
      .mockReturnValue({afterClosed: () => of(true)} as MatDialogRef<unknown>);
    const recipeServiceSpy = jest
      .spyOn(spectator.inject(RecipeService), 'deleteRecipe');

    spectator
      .click('app-delete-button > button');

    expect(recipeServiceSpy)
      .toHaveBeenCalledTimes(1);
    expect(recipeServiceSpy)
      .toHaveBeenCalledWith(TEST_RECIPE.id);
  });

  it('should navigate after delete', async () => {
    jest
      .spyOn(spectator.inject(MatDialog), 'open')
      .mockReturnValue({afterClosed: () => of(true)} as MatDialogRef<unknown>);

    spectator
      .click('app-delete-button > button');

    await spectator
      .fixture
      .whenStable();

    expect(spectator.inject(Location).path())
      .toBe(`/recipes`);
  });
});
