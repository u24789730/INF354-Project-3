import { Component } from '@angular/core';
import { IonicModule, ToastController } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { WatchlistService, WatchlistItem } from 'src/app/services/watchlist.service';
import { WatchedService } from 'src/app/services/watched.service';

@Component({
  selector: 'app-watchlist',
  templateUrl: './watchlist.page.html',
  styleUrls: ['./watchlist.page.scss'],
  standalone: true,
  imports: [IonicModule, FormsModule, CommonModule]
})
export class WatchlistPage {
  watchlist: WatchlistItem[] = [];
  loading = false;

  constructor(
    private watchlistService: WatchlistService,
    private watchedService: WatchedService,
    private router: Router,
    private toastCtrl: ToastController
  ) {}

  loadWatchlist() {
    this.loading = true;
    this.watchlistService.getAll().subscribe({
      next: (items) => {
        this.watchlist = items;
        this.loading = false;
      },
      error: () => { this.loading = false; }
    });
  }

  removeFromWatchlist(movie: WatchlistItem) {
    this.watchlistService.remove(movie.title).subscribe(() => {
      this.watchlist = this.watchlist.filter(m => m.id !== movie.id);
      this.showToast('Removed from watchlist.', 'success');
    });
  }

  markAsWatched(movie: WatchlistItem) {
    this.watchedService.add(movie).subscribe(() => {
      this.watchlist = this.watchlist.filter(m => m.id !== movie.id);
      this.showToast('Marked as watched.', 'success');
    });
  }

  goToDetails(movie: WatchlistItem) {
    this.router.navigate(['/movie-details'], { state: { movie } });
  }

  ionViewWillEnter() {
    this.loadWatchlist();
  }

  private async showToast(message: string, color: string) {
    const toast = await this.toastCtrl.create({ message, duration: 1500, color });
    await toast.present();
  }
}
