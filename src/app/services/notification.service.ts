import { Injectable } from '@angular/core';
import { MatSnackBar, MatSnackBarConfig } from '@angular/material/snack-bar';

@Injectable({
  providedIn: 'root'
})
export class NotificationService {
  constructor(private snackBar: MatSnackBar) {}

  private show(message: string, action: string = 'OK', config: MatSnackBarConfig = {}): void {
    this.snackBar.open(message, action, {
      duration: 3000,
      horizontalPosition: 'right',
      verticalPosition: 'bottom',
      ...config
    });
  }

  success(message: string): void {
    this.show(message, 'OK', {
      panelClass: ['snack-success']
    });
  }

  error(message: string): void {
    this.show(message, 'Close', {
      duration: 5000,
      panelClass: ['snack-error']
    });
  }

  info(message: string): void {
    this.show(message, 'OK', {
      panelClass: ['snack-info']
    });
  }

  warning(message: string): void {
    this.show(message, 'OK', {
      duration: 4000,
      panelClass: ['snack-warning']
    });
  }
}
