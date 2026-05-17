import { Component } from '@angular/core';
import { IonicModule, ToastController } from '@ionic/angular';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MovieService, Movie } from 'src/app/services/movie';

@Component({
  selector: 'app-search',
  templateUrl: './search.page.html',
  styleUrls: ['./search.page.scss'],
  standalone: true,
  imports: [IonicModule, FormsModule, CommonModule]
})
export class SearchPage {
  query = '';
  result: Movie | null = null;
  loading = false;

  constructor(
    private movieService: MovieService,
    private router: Router,
    private toastCtrl: ToastController
  ) {}

  search() {
    if (!this.query.trim()) return;
    this.loading = true;
    this.result = null;
    this.movieService.searchMovie(this.query).subscribe({
      next: (movie) => {
        this.loading = false;
        this.result = movie;
      },
      error: async () => {
        this.loading = false;
        const toast = await this.toastCtrl.create({
          message: 'Movie not found.',
          duration: 2000,
          color: 'warning'
        });
        await toast.present();
      }
    });
  }

  goToDetails(movie: Movie) {
    this.router.navigate(['/movie-details'], { state: { movie } });
  }
}
