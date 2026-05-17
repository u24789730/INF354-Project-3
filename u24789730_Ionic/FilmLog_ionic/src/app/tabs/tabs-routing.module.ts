import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { TabsPage } from './tabs.page';

const routes: Routes = [
  {
    path: '',
    component: TabsPage,
    children: [
      {
        path: 'search',
        loadChildren: () => import('../pages/search/search.module').then(m => m.SearchPageModule)
      },
      {
        path: 'watchlist',
        loadChildren: () => import('../pages/watchlist/watchlist.module').then(m => m.WatchlistPageModule)
      },
      {
        path: 'watched',
        loadChildren: () => import('../pages/watched/watched.module').then(m => m.WatchedPageModule)
      },
      {
        path: 'statistics',
        loadChildren: () => import('../pages/statistics/statistics.module').then(m => m.StatisticsPageModule)
      },
      {
        path: '',
        redirectTo: 'search',
        pathMatch: 'full'
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class TabsPageRoutingModule {}
