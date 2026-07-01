import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface GenderResponse {
  count: number;
  name: string;
  gender: string | null;
  probability: number;
}

@Injectable({ providedIn: 'root' })
export class GenderService {
  private apiUrl = 'https://api.genderize.io';

  constructor(private http: HttpClient) {}

  getGender(name: string): Observable<GenderResponse> {
    return this.http.get<GenderResponse>(`${this.apiUrl}/?name=${encodeURIComponent(name)}`);
  }
}
