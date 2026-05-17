import { Component, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Chart, registerables } from 'chart.js';
import { WatchedService, WatchedItem } from 'src/app/services/watched.service';

Chart.register(...registerables);

interface GenreCount {
  genre: string;
  count: number;
}

@Component({
  selector: 'app-statistics',
  templateUrl: './statistics.page.html',
  styleUrls: ['./statistics.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class StatisticsPage implements AfterViewInit {
  @ViewChild('pieCanvas') pieCanvas!: ElementRef<HTMLCanvasElement>;
  @ViewChild('barCanvas') barCanvas!: ElementRef<HTMLCanvasElement>;

  watched: WatchedItem[] = [];
  topGenres: GenreCount[] = [];
  private pieChart?: Chart;
  private barChart?: Chart;
  viewReady = false;

  constructor(private watchedService: WatchedService) {}

  ngAfterViewInit() {
    this.viewReady = true;
    this.loadStats();
  }

  ionViewWillEnter() {
    if (this.viewReady) {
      this.loadStats();
    }
  }

  private loadStats() {
    this.watchedService.getAll().subscribe((items) => {
      this.watched = items;
      this.topGenres = this.calculateTopGenres(items);
      this.renderPie();
      this.renderBar();
    });
  }

  private calculateTopGenres(items: WatchedItem[]): GenreCount[] {
    const counts: { [key: string]: number } = {};
    for (const item of items) {
      if (!item.genre) continue;
      const genres = item.genre.split(',').map(g => g.trim()).filter(g => g.length > 0);
      for (const g of genres) {
        counts[g] = (counts[g] || 0) + 1;
      }
    }
    return Object.keys(counts)
      .map(g => ({ genre: g, count: counts[g] }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 6);
  }

  private renderPie() {
    if (!this.pieCanvas) return;
    if (this.pieChart) this.pieChart.destroy();
    this.pieChart = new Chart(this.pieCanvas.nativeElement, {
      type: 'pie',
      data: {
        labels: this.topGenres.map(g => g.genre),
        datasets: [{
          data: this.topGenres.map(g => g.count),
          backgroundColor: ['#3880ff', '#3dc2ff', '#5260ff', '#2dd36f', '#ffc409', '#eb445a']
        }]
      },
      options: {
        responsive: true,
        plugins: { legend: { position: 'bottom' }, title: { display: true, text: 'Top 6 Genres' } }
      }
    });
  }

  private renderBar() {
    if (!this.barCanvas) return;
    if (this.barChart) this.barChart.destroy();
    const sorted = [...this.watched].sort((a, b) => b.timesWatched - a.timesWatched).slice(0, 8);
    this.barChart = new Chart(this.barCanvas.nativeElement, {
      type: 'bar',
      data: {
        labels: sorted.map(m => m.title),
        datasets: [{
          label: 'Times Watched',
          data: sorted.map(m => m.timesWatched),
          backgroundColor: '#3880ff'
        }]
      },
      options: {
        responsive: true,
        plugins: { legend: { display: false }, title: { display: true, text: 'Times Watched per Movie' } },
        scales: { y: { beginAtZero: true, ticks: { precision: 0 } } }
      }
    });
  }
}
