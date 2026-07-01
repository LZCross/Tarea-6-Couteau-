import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonContent, IonHeader, IonToolbar, IonTitle, IonButtons,
  IonMenuButton, IonItem, IonInput, IonButton, IonIcon,
  IonSpinner, IonCard, IonCardContent
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { searchOutline, helpCircleOutline } from 'ionicons/icons';
import { AgeService, AgeResponse } from '../../services/age.service';

@Component({
  selector: 'app-age',
  templateUrl: 'age.page.html',
  styleUrls: ['age.page.scss'],
  standalone: true,
  imports: [
    CommonModule, FormsModule,
    IonContent, IonHeader, IonToolbar, IonTitle, IonButtons,
    IonMenuButton, IonItem, IonInput, IonButton, IonIcon,
    IonSpinner, IonCard, IonCardContent
  ],
})
export class AgePage {
  name: string = '';
  result: AgeResponse | null = null;
  loading = false;
  error = '';

  constructor(private ageService: AgeService) {
    addIcons({ searchOutline, helpCircleOutline });
  }

  search() {
    if (!this.name.trim()) return;
    this.loading = true;
    this.result = null;
    this.error = '';

    this.ageService.getAge(this.name.trim()).subscribe({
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

  get ageCategory(): { label: string; emoji: string; color: string; description: string } {
    const age = this.result?.age ?? 0;
    if (age <= 17) return { label: 'Niño', emoji: '👦', color: '#43A047', description: 'Etapa infantil y de crecimiento' };
    if (age <= 35) return { label: 'Joven', emoji: '🧑', color: '#1565C0', description: 'Etapa de energía y proyectos' };
    if (age <= 59) return { label: 'Adulto', emoji: '👨', color: '#FF6F00', description: 'Etapa de madurez y experiencia' };
    return { label: 'Anciano', emoji: '👴', color: '#7C4DFF', description: 'Etapa de sabiduría y legado' };
  }
}
