import { Component, signal } from '@angular/core';
import { MOCK_RECIPES } from './mock-recipes';
import { RecipeModel } from './models';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('My Recipe Box');
  protected readonly recipes = signal<RecipeModel[]>(MOCK_RECIPES);
  protected readonly currentRecipe = signal(0);

  protected previous(): void {
    if(this.currentRecipe() > 0) {
      this.currentRecipe.set(this.currentRecipe() - 1);
    }
    if(this.currentRecipe() == 0) {
      this.currentRecipe.set(this.recipes().length - 1);
    }
    console.log('Previous Recipe Clicked!');
  }

  protected next(): void {
    if(this.currentRecipe() < this.recipes().length - 1) {
      this.currentRecipe.set(this.currentRecipe() + 1);
    }
    if(this.currentRecipe() == this.recipes().length - 1) {
      this.currentRecipe.set(0);
    }
    console.log('Next Recipe Clicked!');
  }
}
