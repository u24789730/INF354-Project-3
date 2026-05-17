import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { IonicModule, ToastController } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-signup',
  templateUrl: './signup.page.html',
  styleUrls: ['./signup.page.scss'],
  standalone: true,
  imports: [IonicModule, FormsModule, CommonModule]
})
export class SignupPage {
  name = '';
  surname = '';
  email = '';
  password = '';
  loading = false;

  constructor(
    private router: Router,
    private authService: AuthService,
    private toastCtrl: ToastController
  ) {}

  signup() {
    if (!this.name || !this.surname || !this.email || !this.password) return;
    this.loading = true;
    this.authService.register(this.name, this.surname, this.email, this.password).subscribe({
      next: async () => {
        this.loading = false;
        const toast = await this.toastCtrl.create({
          message: 'Registration successful. Please log in.',
          duration: 2000,
          color: 'success'
        });
        await toast.present();
        this.router.navigate(['/login']);
      },
      error: async (err) => {
        this.loading = false;
        const message = typeof err.error === 'string' ? err.error : 'Registration failed.';
        const toast = await this.toastCtrl.create({
          message,
          duration: 2000,
          color: 'danger'
        });
        await toast.present();
      }
    });
  }

  goToLogin() {
    this.router.navigate(['/login']);
  }
}
