import {Component} from '@angular/core';
import {RecipeListComponent} from './recipes/components/recipe-list/recipe-list.component';
import {MatToolbarModule} from '@angular/material/toolbar';


@Component({
  selector: 'app-root',
  imports: [RecipeListComponent, MatToolbarModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
}
