import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface WeatherResponse {
  current: {
    temperature_2m: number;
    weather_code: number;
    wind_speed_10m: number;
    relative_humidity_2m: number;
  };
}

@Injectable({ providedIn: 'root' })
export class WeatherService {
  // Coordenadas de Santo Domingo, RD
  private lat = 18.48;
  private lon = -69.91;
  private apiUrl = 'https://api.open-meteo.com/v1/forecast';

  constructor(private http: HttpClient) {}

  getWeather(): Observable<WeatherResponse> {
    return this.http.get<WeatherResponse>(
      `${this.apiUrl}?latitude=${this.lat}&longitude=${this.lon}` +
      `&current=temperature_2m,weather_code,wind_speed_10m,relative_humidity_2m`
    );
  }

  getWeatherDescription(code: number): string {
    if (code === 0) return 'Cielo despejado';
    if (code <= 2) return 'Parcialmente nublado';
    if (code === 3) return 'Nublado';
    if (code <= 49) return 'Niebla';
    if (code <= 59) return 'Llovizna';
    if (code <= 69) return 'Lluvia';
    if (code <= 79) return 'Nieve';
    if (code <= 82) return 'Chubascos';
    if (code <= 99) return 'Tormenta';
    return 'Desconocido';
  }

  getWeatherIcon(code: number): string {
    if (code === 0) return '☀️';
    if (code <= 2) return '⛅';
    if (code === 3) return '☁️';
    if (code <= 49) return '🌫️';
    if (code <= 67) return '🌧️';
    if (code <= 77) return '❄️';
    if (code <= 82) return '🌦️';
    return '⛈️';
  }
}
