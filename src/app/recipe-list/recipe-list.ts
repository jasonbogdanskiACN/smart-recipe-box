import { Component, signal, computed } from '@angular/core';
import { MOCK_RECIPES } from '../mock-recipes';
import { RecipeModel, Ingredient } from '../models';

@Component({
  selector: 'app-recipe-list',
  templateUrl: './recipe-list.html',
  styleUrl: './recipe-list.scss'
})
export class RecipeList {
  protected readonly title = signal('My Recipe Box');
  protected readonly recipes = signal<RecipeModel[]>(MOCK_RECIPES);
  protected readonly currentRecipe = signal(0);
  protected readonly servingSize = signal<number[]>([]);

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

  protected readonly adjustedIngredients = computed(() => 
    this.recipes()[this.currentRecipe()].ingredients.map(ingredient => ({
      ...ingredient,
      quantity: ingredient.quantity * this.servingSize()[this.currentRecipe()]
    })));

  protected incrementServingSize(): void {
    this.servingSize.update(currentValue => {
      var currentRecipeServiceSize = currentValue[this.currentRecipe()];
      currentRecipeServiceSize = (currentRecipeServiceSize || 0) + 1;
      currentValue[this.currentRecipe()] = currentRecipeServiceSize;
      return [...currentValue];
    })
  }

  protected decrementServingSize(): void {
    this.servingSize.update(currentValue => {
      var currentRecipeServiceSize = currentValue[this.currentRecipe()];
      if((currentRecipeServiceSize || 0) <= 0) {
        return [...currentValue];
      }
      currentRecipeServiceSize = (currentRecipeServiceSize || 0) - 1;
      currentValue[this.currentRecipe()] = currentRecipeServiceSize;
      return [...currentValue];
    })
  }
}
