import { Component } from '@angular/core';
import { IonicModule, ToastController } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { WatchedService, WatchedItem } from 'src/app/services/watched.service';

@Component({
  selector: 'app-watched',
  templateUrl: './watched.page.html',
  styleUrls: ['./watched.page.scss'],
  standalone: true,
  imports: [IonicModule, FormsModule, CommonModule]
})
export class WatchedPage {
  watched: WatchedItem[] = [];
  loading = false;

  constructor(
    private watchedService: WatchedService,
    private router: Router,
    private toastCtrl: ToastController
  ) {}

  loadWatched() {
    this.loading = true;
    this.watchedService.getAll().subscribe({
      next: (items) => {
        this.watched = items;
        this.loading = false;
      },
      error: () => { this.loading = false; }
    });
  }

  incrementCount(movie: WatchedItem) {
    this.watchedService.increment(movie.id).subscribe((updated) => {
      movie.timesWatched = updated.timesWatched;
      this.showToast(`Watched ${movie.timesWatched} times.`, 'success');
    });
  }

  resetCount(movie: WatchedItem) {
    this.watchedService.reset(movie.id).subscribe((updated) => {
      movie.timesWatched = updated.timesWatched;
      this.showToast('Counter reset.', 'medium');
    });
  }

  removeFromWatched(movie: WatchedItem) {
    this.watchedService.remove(movie.id).subscribe(() => {
      this.watched = this.watched.filter(m => m.id !== movie.id);
      this.showToast('Removed from watched.', 'success');
    });
  }

  goToDetails(movie: WatchedItem) {
    this.router.navigate(['/movie-details'], { state: { movie } });
  }

  ionViewWillEnter() {
    this.loadWatched();
  }

  private async showToast(message: string, color: string) {
    const toast = await this.toastCtrl.create({ message, duration: 1500, color });
    await toast.present();
  }
}
