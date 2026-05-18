import { Component, inject, OnInit, signal } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { ActivatedRoute, Router } from '@angular/router';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { ChefService } from '../../../services/chef.service';
import { Chef } from '../../../interfaces/chef.interface';
import { ChefForm } from '../chef-form/chef-form';
import { ChefDialog } from '../chef-dialog/chef-dialog';

@Component({
  selector: 'app-chef-detail',
  imports: [
    MatCardModule,
    MatButtonModule,
    MatProgressSpinnerModule,
    MatDialogModule,
    MatSnackBarModule,
  ],
  templateUrl: './chef-detail.html',
  styleUrl: './chef-detail.css',
})
export class ChefDetail implements OnInit {
  private _chefService = inject(ChefService);
  private _route = inject(ActivatedRoute);
  private _router = inject(Router);
  private _dialog = inject(MatDialog);

  chef = signal<Chef | null>(null);
  loading = signal(false);
  error = signal<string>('');

  ngOnInit() {
    const id = this._route.snapshot.paramMap.get('id');
    if (id) {
      this.loadDetail(id);
    } else {
      this.error.set('No se encontró el ID del chef');
    }
  }

  loadDetail(id: string) {
    this.loading.set(true);
    this._chefService.getChefById(id).subscribe({
      next: (data) => {
        this.chef.set(data);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Error al cargar el chef');
        this.loading.set(false);
      },
    });
  }

  returnBack() {
    this._router.navigate(['/chefs']);
  }

  editChef(chef: Chef) {
    const dialogRef = this._dialog.open(ChefForm, {
      width: '480px',
      data: chef,
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.loadDetail(chef.id);
      }
    });
  }

  openDialog(chef: Chef) {
    const dialogRef = this._dialog.open(ChefDialog, {
      width: '420px',
      data: {
        title: 'Eliminar chef',
        subMessage: 'Esta acción no se puede deshacer.',
        btnText: 'Eliminar',
        btnColor: 'warn',
        chef: chef,
        action: 'delete',
      },
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result === true) {
        this._router.navigate(['/chefs']);
      }
    });
  }
}
