import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: 'home',
    loadComponent: () => import('./pages/home/home.page').then(m => m.HomePage),
  },
  {
    path: 'gender',
    loadComponent: () => import('./pages/gender/gender.page').then(m => m.GenderPage),
  },
  {
    path: 'age',
    loadComponent: () => import('./pages/age/age.page').then(m => m.AgePage),
  },
  {
    path: 'university',
    loadComponent: () => import('./pages/university/university.page').then(m => m.UniversityPage),
  },
  {
    path: 'weather',
    loadComponent: () => import('./pages/weather/weather.page').then(m => m.WeatherPage),
  },
  {
    path: 'pokemon',
    loadComponent: () => import('./pages/pokemon/pokemon.page').then(m => m.PokemonPage),
  },
  {
    path: 'wordpress',
    loadComponent: () => import('./pages/wordpress/wordpress.page').then(m => m.WordpressPage),
  },
  {
    path: 'about',
    loadComponent: () => import('./pages/about/about.page').then(m => m.AboutPage),
  },
];
