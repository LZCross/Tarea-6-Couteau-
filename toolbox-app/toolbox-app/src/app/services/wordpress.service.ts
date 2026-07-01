import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface WpPost {
  id: number;
  title: { rendered: string };
  excerpt: { rendered: string };
  link: string;
  date: string;
  featured_media: number;
  _embedded?: any;
}

@Injectable({ providedIn: 'root' })
export class WordpressService {
  // Blog JetBrains con WordPress REST API
  private apiUrl = 'https://blog.jetbrains.com/wp-json/wp/v2/posts';
  public siteUrl = 'https://blog.jetbrains.com';
  public siteLogo = 'https://blog.jetbrains.com/wp-content/uploads/2021/03/jetbrains-logo.png';

  constructor(private http: HttpClient) {}

  getPosts(): Observable<WpPost[]> {
    return this.http.get<WpPost[]>(`${this.apiUrl}?per_page=3&_embed=true`);
  }

  stripHtml(html: string): string {
    return html.replace(/<[^>]*>/g, '').trim();
  }
}
