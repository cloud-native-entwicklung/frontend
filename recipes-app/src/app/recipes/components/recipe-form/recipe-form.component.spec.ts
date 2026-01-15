import {createRoutingFactory, SpectatorRouting} from "@ngneat/spectator/jest";
import {routes} from "../../../app.routes";
import {provideLocationMocks} from "@angular/common/testing";
import {RecipeFormComponent} from "./recipe-form.component";
import {RecipeService} from "../../services/recipe-service/recipe.service";
import {createRecipeServiceMock} from "../../../../test/app";
import {Recipe} from "../../models/recipe.model";
import {Difficulty} from "../../models/difficulty.model";
import {IngredientUnit} from "../../models/ingredient-unit.model";

describe(RecipeFormComponent.name, () => {

  let spectator: SpectatorRouting<RecipeFormComponent>;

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
      },
      {
        unit: IngredientUnit.PIECES,
        quantity: 2,
        name: 'Eier',
      }
    ],
    preparation: 'Backen...',
    lastEdited: new Date(),
  };

  const createComponent = createRoutingFactory({
    component: RecipeFormComponent,
    stubsEnabled: false,
    routes: [...routes],
    providers: [
      provideLocationMocks(),
      {
        provide: RecipeService,
        useValue: createRecipeServiceMock(TEST_RECIPE)
      }
    ]
  });

  beforeEach(() => spectator = createComponent());

  it('should create the component', () => {
    expect(spectator.component)
      .toBeTruthy();
  });

  describe('new recipe', () => {
    it('should have header text "Neues Rezept"', () => {
      expect(spectator.query<HTMLElement>('h1')?.textContent)
        .toEqual('Neues Rezept');
    });
  });

  describe('recipe to edit', () => {

    it('should have header text "Rezept bearbeiten"', () => {
      spectator.setInput('recipeId', TEST_RECIPE.id);
      spectator.detectChanges();
      expect(spectator.query<HTMLElement>('h1')?.textContent)
        .toEqual('Rezept bearbeiten');
    });

    it('should call getRecipe from RecipeService', () => {
      const recipeServiceSpy = jest
        .spyOn(spectator.inject(RecipeService), 'getRecipe');
      spectator.setInput('recipeId', TEST_RECIPE.id);
      spectator.detectChanges();
      expect(recipeServiceSpy)
        .toHaveBeenCalledTimes(1);
      expect(recipeServiceSpy)
        .toHaveBeenCalledWith(TEST_RECIPE.id);
    });

    it('should prefill the form', () => {
      spectator.setInput('recipeId', TEST_RECIPE.id);
      spectator.detectChanges();
      const nameInput = spectator
        .query<HTMLInputElement>('input[formControlName="name"]') ?? undefined;

      expect(nameInput?.value)
        .toEqual(TEST_RECIPE.name);
    });
  });

  describe('form validation', () => {
    describe('name field', () => {
      it('should show error when no value provided', () => {
        const nameInput = spectator
          .query<HTMLInputElement>('input[formControlName="name"]') ?? undefined;
        spectator.focus(nameInput);
        spectator.blur(nameInput);

        expect(spectator.query<HTMLElement>('mat-error > app-form-error > span')?.textContent)
          .toEqual('Bitte gib einen Wert ein.');
      });

      it('should show error when value is to short', () => {
        const nameInput = spectator
          .query<HTMLInputElement>('input[formControlName="name"]') ?? undefined;
        spectator.focus(nameInput);
        spectator.typeInElement('', nameInput);
        spectator.blur(nameInput);

        expect(spectator.query<HTMLElement>('mat-error > app-form-error > span')?.textContent)
          .toEqual('Bitte gib einen Wert ein.');
      });

      it('should be valid', () => {
        const nameInput = spectator
          .query<HTMLInputElement>('input[formControlName="name"]') ?? undefined;
        spectator.focus(nameInput);
        spectator.typeInElement('test', nameInput);
        spectator.blur(nameInput);

        expect(spectator.query<HTMLElement>('mat-error > app-form-error > span')?.textContent)
          .toBeFalsy();
      });
    });
  });

  describe('submit', () => {
    it('should call updateRecipe from RecipeService', async () => {
      const recipeServiceSpy = jest
        .spyOn(spectator.inject(RecipeService), 'updateRecipe');

      spectator.setInput('recipeId', TEST_RECIPE.id);
      spectator.detectChanges();

      spectator.click('button[type="submit"]');

      expect(recipeServiceSpy)
        .toHaveBeenCalledTimes(1);
      expect(recipeServiceSpy)
        .toHaveBeenCalledWith(expect.objectContaining({id: TEST_RECIPE.id}));
    });
  });
});
