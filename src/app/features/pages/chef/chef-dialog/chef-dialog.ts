import { Component, inject, signal } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ChefService } from '../../../services/chef.service';
import { Chef } from '../../../interfaces/chef.interface';

@Component({
  selector: 'app-chef-dialog',
  imports: [],
  templateUrl: './chef-dialog.html',
  styleUrl: './chef-dialog.css',
})
export class ChefDialog {
  private _chefService = inject(ChefService);
  private snackBar = inject(MatSnackBar);
  private dialogRef = inject(MatDialogRef<ChefDialog>);
  public data = inject(MAT_DIALOG_DATA);

  chef: Chef | null = null;
  loading = signal(false);

  ngOnInit() {
    if (this.data) {
      this.chef = this.data.chef;
    }
  }

  delete() {
    if (!this.chef) return;
    this.loading.set(true);

    this._chefService.deleteChef(this.chef.id).subscribe({
      next: () => {
        this.loading.set(false);
        this.snackBar.open(`Chef "${this.chef?.name}" eliminado correctamente`, 'Cerrar', {
          duration: 2000,
        });
        this.dialogRef.close(true);
      },
      error: () => {
        this.loading.set(false);
        this.snackBar.open('Error al eliminar el chef', 'Cerrar', { duration: 2000 });
      },
    });
  }

  cancel() {
    this.dialogRef.close(false);
  }
}
