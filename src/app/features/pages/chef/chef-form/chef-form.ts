import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { ChefService } from '../../../services/chef.service';
import { Chef } from '../../../interfaces/chef.interface';

@Component({
  selector: 'app-chef-form',
  imports: [MatDialogModule, MatButtonModule, ReactiveFormsModule, MatFormFieldModule, MatInputModule],
  templateUrl: './chef-form.html',
  styleUrl: './chef-form.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ChefForm implements OnInit {
  private _chefService = inject(ChefService);
  private _snackBar = inject(MatSnackBar);
  _dialogRef = inject(MatDialogRef<ChefForm>);

  chef: Chef = inject(MAT_DIALOG_DATA);

  loading = signal(false);
  isEdit = signal<boolean>(false);
  error = signal<string | null>(null);

  chefForm = new FormGroup({
    name: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.minLength(3)] }),
    gender: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    country: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.minLength(2)] }),
    city: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.minLength(2)] }),
  });

  ngOnInit() {
    if (this.chef) {
      this.isEdit.set(true);
      this.chefForm.patchValue({
        name: this.chef.name,
        gender: this.chef.gender,
        country: this.chef.country,
        city: this.chef.city,
      });
    }
  }

  saveChef() {
    if (this.chefForm.invalid) return;

    this.loading.set(true);

    const payload: Partial<Chef> = this.chefForm.getRawValue();

    const request = this.isEdit()
      ? this._chefService.updateChef(this.chef!.id, payload)
      : this._chefService.addChef(payload);

    request.subscribe({
      next: () => {
        this.loading.set(false);

        this._snackBar.open(
          this.isEdit() ? 'Chef actualizado correctamente' : 'Chef creado correctamente',
          'Cerrar',
          { duration: 2000 }
        );

        this._dialogRef.close(true);
      },
      error: () => {
        this.loading.set(false);
        this._snackBar.open('Error al guardar el chef', 'Cerrar', { duration: 2000 });
      }
    });
  }
}
