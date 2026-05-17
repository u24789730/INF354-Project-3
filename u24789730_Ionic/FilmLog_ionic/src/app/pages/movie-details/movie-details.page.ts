import { Component, OnInit } from '@angular/core';
import { IonicModule, ToastController } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Movie } from 'src/app/services/movie';
import { WatchlistService } from 'src/app/services/watchlist.service';
import { WatchedService } from 'src/app/services/watched.service';

@Component({
  selector: 'app-movie-details',
  templateUrl: './movie-details.page.html',
  styleUrls: ['./movie-details.page.scss'],
  standalone: true,
  imports: [IonicModule, FormsModule, CommonModule]
})
export class MovieDetailsPage implements OnInit {
  movie: Movie = { title: '', year: '', poster: '', actors: '', genre: '', imdbId: '' };

  constructor(
    private router: Router,
    private watchlistService: WatchlistService,
    private watchedService: WatchedService,
    private toastCtrl: ToastController
  ) {}

  ngOnInit() {
    const nav = window.history.state;
    if (nav && nav.movie) {
      this.movie = nav.movie;
    }
  }

  addToWatchlist() {
    this.watchlistService.add(this.movie).subscribe({
      next: () => this.showToast('Added to watchlist.', 'success'),
      error: async (err) => {
        const message = typeof err.error === 'string' ? err.error : 'Could not add.';
        this.showToast(message, 'warning');
      }
    });
  }

  addToWatched() {
    this.watchedService.add(this.movie).subscribe({
      next: () => this.showToast('Marked as watched.', 'success'),
      error: () => this.showToast('Could not mark as watched.', 'danger')
    });
  }

  goBack() {
    this.router.navigate(['/tabs/search']);
  }

  private async showToast(message: string, color: string) {
    const toast = await this.toastCtrl.create({ message, duration: 1500, color });
    await toast.present();
  }
}
