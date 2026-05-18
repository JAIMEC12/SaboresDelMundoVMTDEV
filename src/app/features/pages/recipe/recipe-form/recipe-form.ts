import { ChangeDetectionStrategy, Component, inject, OnInit, signal, Type } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { RecipeService } from '../../../services/recipe.service';
import { Recipe } from '../../../interfaces/recipe.interface';

@Component({
  selector: 'app-recipe-form',
  imports: [
    MatDialogModule,
    MatButtonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
  ],
  templateUrl: './recipe-form.html',
  styleUrl: './recipe-form.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RecipeForm implements OnInit {
  private _recipeService = inject(RecipeService);
  private _snackBar = inject(MatSnackBar);
  _dialogRef = inject(MatDialogRef<RecipeForm>);

  recipe: Recipe = inject(MAT_DIALOG_DATA);

  loading = signal(false);
  isEdit = signal<boolean>(false);
  error = signal<string | null>(null);

  recipeForm = new FormGroup({
    name: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(3)],
    }),

    description: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(5)],
    }),

    country: new FormControl('', {
      nonNullable: true,
      validators: [
        Validators.required,
        Validators.minLength(3),
        Validators.maxLength(30),
        Validators.pattern(/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/),
      ],
    }),
  });

  ngOnInit() {
    if (this.recipe) {
      this.isEdit.set(true);
      this.recipeForm.patchValue({
        name: this.recipe.name,
        description: this.recipe.description,
        country: this.recipe.country,
      });
    }
  }

  saveRecipe() {
    if (this.recipeForm.invalid) return;

    this.loading.set(true);

    const payload: Partial<Recipe> = this.recipeForm.getRawValue();

    const request = this.isEdit()
      ? this._recipeService.updateRecipe(this.recipe!.id, payload)
      : this._recipeService.addRecipe(payload);

    request.subscribe({
      next: () => {
        this.loading.set(false);

        this._snackBar.open(
          this.isEdit() ? 'Receta actualizada correctamente' : 'Receta creada correctamente',
          'Cerrar',
          { duration: 2000 },
        );

        this._dialogRef.close(true);
      },

      error: () => {
        this.loading.set(false);

        this._snackBar.open('Error al guardar la receta', 'Cerrar', { duration: 2000 });
      },
    });
  }
}
