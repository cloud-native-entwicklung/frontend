import {routes} from '../../../app.routes';
import {provideLocationMocks} from '@angular/common/testing';
import {MatDialog, MatDialogRef} from '@angular/material/dialog';
import {of} from 'rxjs';
import {Location} from '@angular/common';
import {provideRouter, withComponentInputBinding} from '@angular/router';
import {beforeEach, describe, it, vi} from 'vitest';
import {ComponentFixture, TestBed} from '@angular/core/testing';
import {RouterTestingHarness} from '@angular/router/testing';
import {RecipeDetailComponent} from './recipe-detail.component';
import {createRecipeServiceMock} from "../../../../test/app";
import {Recipe} from '../../models/recipe.model';
import { Difficulty } from '../../models/difficulty.model';
import { IngredientUnit } from '../../models/ingredient-unit.model';
import { RecipeService } from '../../services/recipe-service/recipe.service';

describe(RecipeDetailComponent.name, () => {

  let fixture: ComponentFixture<RecipeDetailComponent>;
  let componentInstance: RecipeDetailComponent;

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

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RecipeDetailComponent],
      providers: [
        provideLocationMocks(),
        {
          provide: RecipeService,
          useValue: createRecipeServiceMock(TEST_RECIPE)
        },
        MatDialog,
        provideRouter([...routes], withComponentInputBinding()),
      ],
    }).compileComponents();

    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl(
      `/recipes/${TEST_RECIPE.id}`,
      RecipeDetailComponent
    );

    fixture = TestBed.createComponent(RecipeDetailComponent);
    componentInstance = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create the component', () => {
    expect(componentInstance).toBeTruthy();
  });

  it('should call getRecipe from RecipeService', () => {
    const recipeService = TestBed.inject<RecipeService>(RecipeService);
    const recipeServiceSpy = vi.spyOn(
      recipeService,
      'getRecipe'
    );
    expect(recipeServiceSpy).toHaveBeenCalledWith(TEST_RECIPE.id);
  });

  it('should navigate after delete', async () => {
    vi.spyOn(TestBed.inject<MatDialog>(MatDialog), 'open').mockReturnValue({
      afterClosed: () => of(true),
    } as unknown as MatDialogRef<unknown, unknown>);

    const nativeElement = fixture.nativeElement as HTMLElement;
    (
      nativeElement.querySelector(
        'app-delete-button > button'
      ) as HTMLButtonElement
    )?.click();
    await fixture.whenStable();

    expect(TestBed.inject(Location).path()).toBe(`/recipes`);
  });
});
