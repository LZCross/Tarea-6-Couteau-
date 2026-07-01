import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  IonContent, IonHeader, IonToolbar, IonTitle, IonButtons,
  IonMenuButton, IonIcon, IonSpinner, IonCard, IonCardContent,
  IonButton, IonRefresher, IonRefresherContent
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { openOutline, refreshOutline, calendarOutline } from 'ionicons/icons';
import { WordpressService, WpPost } from '../../services/wordpress.service';

@Component({
  selector: 'app-wordpress',
  templateUrl: 'wordpress.page.html',
  styleUrls: ['wordpress.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonContent, IonHeader, IonToolbar, IonTitle, IonButtons,
    IonMenuButton, IonIcon, IonSpinner, IonCard, IonCardContent,
    IonButton, IonRefresher, IonRefresherContent
  ],
})
export class WordpressPage implements OnInit {
  posts: WpPost[] = [];
  loading = true;
  error = '';

  constructor(public wpService: WordpressService) {
    addIcons({ openOutline, refreshOutline, calendarOutline });
  }

  ngOnInit() {
    this.loadPosts();
  }

  loadPosts(event?: any) {
    this.loading = true;
    this.error = '';
    this.wpService.getPosts().subscribe({
      next: (data) => {
        this.posts = data;
        this.loading = false;
        if (event) event.target.complete();
      },
      error: () => {
        this.error = 'No se pudieron cargar las noticias. Intenta de nuevo.';
        this.loading = false;
        if (event) event.target.complete();
      }
    });
  }

  openPost(url: string) {
    window.open(url, '_blank');
  }

  getExcerpt(html: string): string {
    const text = this.wpService.stripHtml(html);
    return text.length > 180 ? text.substring(0, 180) + '...' : text;
  }

  formatDate(dateStr: string): string {
    const date = new Date(dateStr);
    const months = ['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'];
    return `${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()}`;
  }

  getTitle(html: string): string {
    return this.wpService.stripHtml(html);
  }

  getFeaturedImage(post: WpPost): string {
    return post._embedded?.['wp:featuredmedia']?.[0]?.source_url ?? '';
  }
}
