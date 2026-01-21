import { Component } from '@angular/core';
import { RecipeList } from './recipe-list/recipe-list';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.scss',
  imports: [RecipeList]
})
export class App {

}
