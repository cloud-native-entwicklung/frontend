import {RecipeListItemComponent} from './recipe-list-item.component';
import {routes} from '../../../app.routes';
import {provideLocationMocks} from '@angular/common/testing';
import {ComponentFixture, TestBed} from '@angular/core/testing';
import {provideRouter} from '@angular/router';
import {beforeEach, describe, it, expect} from 'vitest';
import {RouterTestingHarness} from '@angular/router/testing';
import { Recipe } from '../../models/recipe.model';
import { Difficulty } from '../../models/difficulty.model';
import { IngredientUnit } from '../../models/ingredient-unit.model';

describe(RecipeListItemComponent.name, () => {

  let fixture: ComponentFixture<RecipeListItemComponent>;
  let componentInstance: RecipeListItemComponent;
  let harness: RouterTestingHarness;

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
    TestBed.configureTestingModule({
      imports: [RecipeListItemComponent],
      providers: [provideLocationMocks(), provideRouter([...routes])],
    });

    fixture = TestBed.createComponent(RecipeListItemComponent);
    componentInstance = fixture.componentInstance;
    fixture.componentRef.setInput('recipe', TEST_RECIPE);

    harness = await RouterTestingHarness.create('/recipes');
  });

  it('should create the component', () => {
    expect(componentInstance).toBeTruthy();
  });

  describe('header', () => {
    it('should render a mat-card-header', () => {
      const nativeElement = fixture.nativeElement as HTMLElement;
      expect(nativeElement.querySelectorAll('mat-card-header').length).toBe(1);
    });

    it('should render a title inside mat-card-header', () => {
      const nativeElement = fixture.nativeElement as HTMLElement;
      expect(nativeElement.querySelector('mat-card-title')).toBeTruthy();
    });

    it('should render subtitle img inside mat-card-header', () => {
      const nativeElement = fixture.nativeElement as HTMLElement;
      expect(nativeElement.querySelector('mat-card-subtitle')).toBeTruthy();
    });
  });
});
