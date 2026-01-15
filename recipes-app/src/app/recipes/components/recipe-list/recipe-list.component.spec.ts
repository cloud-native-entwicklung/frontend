import {RecipeListComponent} from './recipe-list.component';
import {RecipeService} from "../../services/recipe-service/recipe.service";
import {createRecipeServiceMock} from "../../../../test/app";
import {Recipe} from "../../models/recipe.model";
import {Difficulty} from "../../models/difficulty.model";
import {IngredientUnit} from "../../models/ingredient-unit.model";
import {createRoutingFactory, SpectatorRouting} from "@ngneat/spectator/jest";
import {RecipeListItemComponent} from "../recipe-list-item/recipe-list-item.component";

describe(RecipeListComponent.name, () => {

  const TEST_RECIPES: Recipe[] = [
    {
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
    },
    {
      id: '2',
      name: 'Spaghetti',
      img: '/recipe_pictures/spaghetti.jpg',
      servings: 1,
      duration: 10,
      difficulty: Difficulty.EASY,
      ingredients: [
        {
          unit: IngredientUnit.GRAMS,
          quantity: 200,
          name: 'Spaghetti',
        }
      ],
      preparation: 'Kochen',
      lastEdited: new Date(),
    },
  ];

  describe('with recipes', () => {
    let spectator: SpectatorRouting<RecipeListComponent>;
    const createComponent = createRoutingFactory({
      component: RecipeListComponent,
      stubsEnabled: false,
      providers: [
        {
          provide: RecipeService,
          useValue: createRecipeServiceMock(...TEST_RECIPES),
        }
      ],
    });

    beforeEach(() => spectator = createComponent());

    it('should create the component', () => {
      expect(spectator.component).toBeTruthy();
    });

    it('should render one app-recipe-list-item for each recipe returned from RecipeService', () => {
      const recipeCount = TEST_RECIPES.length;
      const items = spectator.queryAll(RecipeListItemComponent);
      expect(items.length).toEqual(recipeCount);
    });
  });

  describe('without recipes', () => {
    let spectator: SpectatorRouting<RecipeListComponent>;
    const createComponent = createRoutingFactory({
      component: RecipeListComponent,
      stubsEnabled: false,
      providers: [
        {
          provide: RecipeService,
          useValue: createRecipeServiceMock(),
        }
      ],
    });

    beforeEach(() => spectator = createComponent());

    it('should render no app-recipe-list-item when no recipe is returned from RecipeService', () => {
      const items = spectator.queryAll(RecipeListItemComponent);
      expect(items.length).toEqual(0);
    });

    it('should render text "Keine Rezepte vorhanden" when no recipe is returned from RecipeService', () => {
      expect(spectator.query('p')?.textContent).toContain('Keine Rezepte vorhanden');
    });
  });
});
