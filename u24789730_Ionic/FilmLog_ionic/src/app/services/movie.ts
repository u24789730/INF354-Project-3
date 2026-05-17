import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';

export interface Movie {
  title: string;
  year: string;
  poster: string;
  actors: string;
  genre: string;
  imdbId: string;
}

@Injectable({ providedIn: 'root' })
export class MovieService {
  private apiUrl = `${environment.apiBase}/api/movies`;

  constructor(private http: HttpClient) {}

  searchMovie(title: string): Observable<Movie> {
    return this.http.get<Movie>(`${this.apiUrl}/search?t=${encodeURIComponent(title)}`);
  }
}
