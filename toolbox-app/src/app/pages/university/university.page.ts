import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonContent, IonHeader, IonToolbar, IonTitle, IonButtons,
  IonMenuButton, IonItem, IonInput, IonButton, IonIcon,
  IonSpinner, IonCard, IonCardContent, IonList, IonLabel,
  IonBadge
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { searchOutline, globeOutline, linkOutline, schoolOutline } from 'ionicons/icons';
import { UniversityService, University } from '../../services/university.service';

@Component({
  selector: 'app-university',
  templateUrl: 'university.page.html',
  styleUrls: ['university.page.scss'],
  standalone: true,
  imports: [
    CommonModule, FormsModule,
    IonContent, IonHeader, IonToolbar, IonTitle, IonButtons,
    IonMenuButton, IonItem, IonInput, IonButton, IonIcon,
    IonSpinner, IonCard, IonCardContent, IonList, IonLabel, IonBadge
  ],
})
export class UniversityPage {
  country: string = 'Dominican Republic';
  universities: University[] = [];
  loading = false;
  error = '';
  searched = false;

  constructor(private universityService: UniversityService) {
    addIcons({ searchOutline, globeOutline, linkOutline, schoolOutline });
  }

  search() {
    if (!this.country.trim()) return;
    this.loading = true;
    this.universities = [];
    this.error = '';
    this.searched = true;

    this.universityService.getUniversities(this.country.trim()).subscribe({
      next: (data) => {
        this.universities = data;
        this.loading = false;
      },
      error: () => {
        this.error = 'Error al consultar universidades. Intenta de nuevo.';
        this.loading = false;
      }
    });
  }

  openUrl(url: string) {
    window.open(url, '_blank');
  }
}
