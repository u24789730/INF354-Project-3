import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Movie } from './movie';

export interface WatchedItem extends Movie {
  id: number;
  timesWatched: number;
}

@Injectable({ providedIn: 'root' })
export class WatchedService {
  private apiUrl = `${environment.apiBase}/api/watched`;

  constructor(private http: HttpClient) {}

  getAll(): Observable<WatchedItem[]> {
    return this.http.get<WatchedItem[]>(this.apiUrl);
  }

  add(movie: Movie): Observable<WatchedItem> {
    return this.http.post<WatchedItem>(this.apiUrl, movie);
  }

  increment(id: number): Observable<WatchedItem> {
    return this.http.put<WatchedItem>(`${this.apiUrl}/${id}`, {});
  }

  remove(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`, { responseType: 'text' });
  }

  reset(id: number): Observable<WatchedItem> {
    return this.http.post<WatchedItem>(`${this.apiUrl}/reset/${id}`, {});
  }
}
