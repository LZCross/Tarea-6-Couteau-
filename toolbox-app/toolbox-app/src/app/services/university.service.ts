import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface University {
  name: string;
  domains: string[];
  web_pages: string[];
  country: string;
  alpha_two_code: string;
}

@Injectable({ providedIn: 'root' })
export class UniversityService {
  private apiUrl = 'https://adamix.net/proxy.php';

  constructor(private http: HttpClient) {}

  getUniversities(country: string): Observable<University[]> {
    return this.http.get<University[]>(`${this.apiUrl}?country=${encodeURIComponent(country)}`);
  }
}
