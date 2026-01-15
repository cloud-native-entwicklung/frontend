import {Component} from '@angular/core';
import {recipes} from '../../data/recipe.dummy.data';
import {MatButtonModule} from '@angular/material/button';
import {MatCardModule} from '@angular/material/card';
import {MatDividerModule} from '@angular/material/divider';
import {MatGridListModule} from '@angular/material/grid-list';
import {DatePipe} from "@angular/common";
import {Difficulty} from "../../models/difficulty.model";

@Component({
  selector: 'app-recipe-list',
  imports: [MatCardModule, MatButtonModule, MatDividerModule, MatGridListModule, DatePipe],
  templateUrl: './recipe-list.component.html'
})
export class RecipeListComponent {
  protected recipes = recipes;

  protected getDifficultyLabel(difficulty: Difficulty): string {
    switch (difficulty) {
      case Difficulty.EASY:
        return 'einfach';
      case Difficulty.MEDIUM:
        return 'mittel';
      case Difficulty.HARD:
        return 'schwer';
    }
  }
}
