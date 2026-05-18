import { Component, inject, OnInit, signal } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { ActivatedRoute, Router } from '@angular/router';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { Subject } from 'rxjs';
import { RecipeService } from '../../../services/recipe.service';
import { Recipe } from '../../../interfaces/recipe.interface';
import { RecipeForm } from '../recipe-form/recipe-form';
import { RecipeDialog } from '../recipe-dialog/recipe-dialog';

@Component({
  selector: 'app-recipe-detail',
  imports: [
    MatCardModule,
    MatButtonModule,
    MatProgressSpinnerModule,
    MatDialogModule,
    MatSnackBarModule,
  ],
  templateUrl: './recipe-detail.html',
  styleUrl: './recipe-detail.css',
})
export class RecipeDetail implements OnInit {
  private _recipeService = inject(RecipeService);
  private _route = inject(ActivatedRoute);
  private _router = inject(Router);
  private _dialog = inject(MatDialog);
  private _snackBar = inject(MatSnackBar);

  recipe = signal<Recipe | null>(null);
  loading = signal(false);
  error = signal<string>('');

  ngOnInit() {
    const id = this._route.snapshot.paramMap.get('id');
    if (id) {
      this.loadDetail(id);
    } else {
      this.error.set('No se encontró el ID de la receta');
    }
  }

  loadDetail(id: string) {
    this.loading.set(true);
    this._recipeService.getRecipeById(id).subscribe({
      next: (data) => {
        this.recipe.set(data);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Error al cargar la receta');
        this.loading.set(false);
      },
    });
  }

  returnBack() {
    this._router.navigate(['/recipes']);
  }

  editRecipe(recipe: Recipe) {
    const dialogRef = this._dialog.open(RecipeForm, {
      width: '480px',
      data: recipe,
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.loadDetail(recipe.id);
      }
    });
  }

   abrirDialog(recipe: Recipe) {
  const dialogRef = this._dialog.open(RecipeDialog, {  // ← componente aquí
    width: '420px',
    data: {
      title: 'Eliminar receta',
      subMessage: 'Esta acción no se puede deshacer.',
      btnText: 'Eliminar',
      btnColor: 'warn',
      recipe: recipe,
      action: 'delete',
    }
  });

  dialogRef.afterClosed().subscribe((result) => {
    if (result === true) {
      this._router.navigate(['/recipes']);
    }
  });
}
}
