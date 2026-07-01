import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonContent, IonHeader, IonToolbar, IonTitle, IonButtons,
  IonMenuButton, IonItem, IonInput, IonButton, IonIcon,
  IonSpinner, IonCard, IonCardContent, IonCardHeader, IonCardTitle
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { searchOutline, maleOutline, femaleOutline, helpCircleOutline } from 'ionicons/icons';
import { GenderService, GenderResponse } from '../../services/gender.service';

@Component({
  selector: 'app-gender',
  templateUrl: 'gender.page.html',
  styleUrls: ['gender.page.scss'],
  standalone: true,
  imports: [
    CommonModule, FormsModule,
    IonContent, IonHeader, IonToolbar, IonTitle, IonButtons,
    IonMenuButton, IonItem, IonInput, IonButton, IonIcon,
    IonSpinner, IonCard, IonCardContent, IonCardHeader, IonCardTitle
  ],
})
export class GenderPage {
  name: string = '';
  result: GenderResponse | null = null;
  loading = false;
  error = '';

  constructor(private genderService: GenderService) {
    addIcons({ searchOutline, maleOutline, femaleOutline, helpCircleOutline });
  }

  search() {
    if (!this.name.trim()) return;
    this.loading = true;
    this.result = null;
    this.error = '';

    this.genderService.getGender(this.name.trim()).subscribe({
      next: (data) => {
        this.result = data;
        this.loading = false;
      },
      error: () => {
        this.error = 'Error al consultar la API. Intenta de nuevo.';
        this.loading = false;
      }
    });
  }

  get isMale(): boolean {
    return this.result?.gender === 'male';
  }

  get isFemale(): boolean {
    return this.result?.gender === 'female';
  }

  get genderLabel(): string {
    if (this.result?.gender === 'male') return 'Masculino';
    if (this.result?.gender === 'female') return 'Femenino';
    return 'Desconocido';
  }

  get probabilityPercent(): string {
    return this.result ? Math.round(this.result.probability * 100) + '%' : '';
  }

  get bgColor(): string {
    if (!this.result || !this.result.gender) return '';
    return this.result.gender === 'male' ? '#1565C0' : '#E91E8C';
  }
}
