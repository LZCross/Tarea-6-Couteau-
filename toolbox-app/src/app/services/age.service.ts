import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface AgeResponse {
  count: number;
  name: string;
  age: number | null;
}

@Injectable({ providedIn: 'root' })
export class AgeService {
  private apiUrl = 'https://api.agify.io';

  constructor(private http: HttpClient) {}

  getAge(name: string): Observable<AgeResponse> {
    return this.http.get<AgeResponse>(`${this.apiUrl}/?name=${encodeURIComponent(name)}`);
  }
}
