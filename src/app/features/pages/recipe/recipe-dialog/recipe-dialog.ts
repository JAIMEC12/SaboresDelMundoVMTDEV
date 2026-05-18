import { Component, inject, signal } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { RecipeService } from '../../../services/recipe.service';
import { Recipe } from '../../../interfaces/recipe.interface';
@Component({
  selector: 'app-recipe-dialog',
  imports: [],
  templateUrl: './recipe-dialog.html',
  styleUrl: './recipe-dialog.css',
})
export class RecipeDialog {
  private _recipeService = inject(RecipeService);
  private snackBar = inject(MatSnackBar);
  private dialogRef = inject(MatDialogRef<RecipeDialog>);
  public data = inject(MAT_DIALOG_DATA);

  recipe: Recipe | null = null;
  loading = signal(false);

  ngOnInit() {
    if (this.data) {
      this.recipe = this.data.recipe;
    }
  }

  delete() {
    if (!this.recipe) return;
    this.loading.set(true);

    this._recipeService.deleteRecipe(this.recipe.id).subscribe({
      next: () => {
        this.loading.set(false);
        this.snackBar.open(`Receta "${this.recipe?.name}" eliminada correctamente`, 'Cerrar', {
          duration: 2000,
        });
        this.dialogRef.close(true);
      },
      error: () => {
        this.loading.set(false);
        this.snackBar.open('Error al eliminar la receta', 'Cerrar', { duration: 2000 });
      },
    });
  }

  cancel() {
    this.dialogRef.close(false);
  }
}
