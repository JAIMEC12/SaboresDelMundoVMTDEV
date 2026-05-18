import { Component, inject, OnInit } from '@angular/core';
import { Recipe } from '../../../interfaces/recipe.interface';
import { RecipeService } from '../../../services/recipe.service';
import { MatCardModule } from '@angular/material/card';
import { MatDialog } from '@angular/material/dialog';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { Router, RouterLink } from '@angular/router';
import { RecipeForm } from '../recipe-form/recipe-form';
import { Subject } from 'rxjs';
import { RecipeDialog } from '../recipe-dialog/recipe-dialog';

@Component({
  selector: 'app-recipe-list',
  imports: [MatCardModule, RouterLink, MatProgressSpinner],
  templateUrl: './recipe-list.html',
  styleUrl: './recipe-list.css',
})
export class RecipeList implements OnInit {
  private _recipeService = inject(RecipeService);
  recipes: Recipe[] = [];
  loading = false;
  error = '';

  constructor(private dialog: MatDialog) {}

  ngOnInit(): void {
    this.loadRecipes();
  }

  loadRecipes(): void {
    this.loading = true;
    this.error = '';

    this._recipeService.getRecipes().subscribe({
      next: (data) => {
        this.recipes = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Error loading recipes';
        this.loading = false;
      },
    });
  }

  addRecipe(recipe: Recipe): void {
    const dialogRef = this.dialog.open(RecipeForm, {
      width: '480px',
      data: recipe,
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.loadRecipes();
      }
    });
  }

  upsertRecipe(recipe: Recipe | null): void {
    const dialogRef = this.dialog.open(RecipeForm, {
      width: '480px',
      data: recipe,
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.loadRecipes();
      }
    });
  }

  openDialog(recipe: Recipe) {
    const dialogRef = this.dialog.open(RecipeDialog, {
      width: '420px',
      data: {
        title: 'Eliminar receta',
        subMessage: 'Esta acción no se puede deshacer.',
        btnText: 'Eliminar',
        btnColor: 'warn',
        recipe: recipe,
        action: 'delete',
      },
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result === true) {
        this.loadRecipes();
      }
    });
  }
}
