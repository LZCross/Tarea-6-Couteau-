import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  IonContent, IonHeader, IonToolbar, IonTitle, IonButtons,
  IonMenuButton, IonIcon, IonSpinner, IonRefresher, IonRefresherContent
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { refreshOutline } from 'ionicons/icons';
import { WeatherService, WeatherResponse } from '../../services/weather.service';

@Component({
  selector: 'app-weather',
  templateUrl: 'weather.page.html',
  styleUrls: ['weather.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonContent, IonHeader, IonToolbar, IonTitle, IonButtons,
    IonMenuButton, IonIcon, IonSpinner, IonRefresher, IonRefresherContent
  ],
})
export class WeatherPage implements OnInit {
  weather: WeatherResponse | null = null;
  loading = true;
  error = '';
  today = new Date();

  constructor(private weatherService: WeatherService) {
    addIcons({ refreshOutline });
  }

  ngOnInit() {
    this.loadWeather();
  }

  loadWeather(event?: any) {
    this.loading = true;
    this.error = '';
    this.weatherService.getWeather().subscribe({
      next: (data) => {
        this.weather = data;
        this.loading = false;
        if (event) event.target.complete();
      },
      error: () => {
        this.error = 'No se pudo cargar el clima. Verifica tu conexión.';
        this.loading = false;
        if (event) event.target.complete();
      }
    });
  }

  get temperature(): number {
    return Math.round(this.weather?.current.temperature_2m ?? 0);
  }

  get weatherDescription(): string {
    return this.weatherService.getWeatherDescription(this.weather?.current.weather_code ?? 0);
  }

  get weatherIcon(): string {
    return this.weatherService.getWeatherIcon(this.weather?.current.weather_code ?? 0);
  }

  get humidity(): number {
    return Math.round(this.weather?.current.relative_humidity_2m ?? 0);
  }

  get windSpeed(): number {
    return Math.round(this.weather?.current.wind_speed_10m ?? 0);
  }

  get dayOfWeek(): string {
    const days = ['Domingo','Lunes','Martes','Miércoles','Jueves','Viernes','Sábado'];
    return days[this.today.getDay()];
  }

  get formattedDate(): string {
    const months = ['enero','febrero','marzo','abril','mayo','junio',
      'julio','agosto','septiembre','octubre','noviembre','diciembre'];
    return `${this.today.getDate()} de ${months[this.today.getMonth()]} ${this.today.getFullYear()}`;
  }
}
