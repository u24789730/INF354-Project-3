import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Movie } from './movie';

export interface WatchlistItem extends Movie {
  id: number;
}

@Injectable({ providedIn: 'root' })
export class WatchlistService {
  private apiUrl = `${environment.apiBase}/api/watchlist`;

  constructor(private http: HttpClient) {}

  getAll(): Observable<WatchlistItem[]> {
    return this.http.get<WatchlistItem[]>(this.apiUrl);
  }

  add(movie: Movie): Observable<WatchlistItem> {
    return this.http.post<WatchlistItem>(this.apiUrl, movie);
  }

  remove(title: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${encodeURIComponent(title)}`, { responseType: 'text' });
  }
}
