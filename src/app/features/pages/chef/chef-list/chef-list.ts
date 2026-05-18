import { Component, inject, OnInit } from '@angular/core';
import { ChefService } from '../../../services/chef.service';
import { Chef } from '../../../interfaces/chef.interface';
import { MatCardModule } from '@angular/material/card';
import { MatDialog } from '@angular/material/dialog';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { RouterLink } from '@angular/router';
import { ChefForm } from '../chef-form/chef-form';
import { ChefDialog } from '../chef-dialog/chef-dialog';

@Component({
  selector: 'app-chef-list',
  imports: [MatCardModule, RouterLink, MatProgressSpinnerModule],
  templateUrl: './chef-list.html',
  styleUrl: './chef-list.css',
})
export class ChefList implements OnInit {
  private _chefService = inject(ChefService);
  chefs: Chef[] = [];
  loading = false;
  error = '';
  constructor(private dialog: MatDialog) {}

  ngOnInit(): void {
    this.loadChefs();
  }

  loadChefs(): void {
    this.loading = true;
    this.error = '';

    this._chefService.getChefs().subscribe({
      next: (data) => {
        this.chefs = data;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Error loading chefs';
        this.loading = false;
      },
    });
  }

  upsertChef(chef: Chef | null): void {
    const dialogRef = this.dialog.open(ChefForm, {
      width: '480px',
      data: chef,
    });

    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        this.loadChefs();
      }
    });
  }

  openDialog(chef: Chef) {
    const dialogRef = this.dialog.open(ChefDialog, {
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
        this.loadChefs();
      }
    });
  }
}
