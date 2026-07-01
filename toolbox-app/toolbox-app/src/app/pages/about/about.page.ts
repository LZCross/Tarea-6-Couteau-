import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  IonContent, IonHeader, IonToolbar, IonTitle, IonButtons,
  IonMenuButton, IonIcon, IonButton
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import {
  mailOutline, callOutline, logoGithub, logoLinkedin,
  codeSlashOutline, globeOutline
} from 'ionicons/icons';

@Component({
  selector: 'app-about',
  templateUrl: 'about.page.html',
  styleUrls: ['about.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonContent, IonHeader, IonToolbar, IonTitle, IonButtons,
    IonMenuButton, IonIcon, IonButton
  ],
})
export class AboutPage {
  contact = {
    name: 'Lizander Cross',
    title: 'Desarrollador Web & Mobile',
    career: 'Ingeniería en Tecnología de Software',
    institute: 'ITLA - Instituto Tecnológico de Las Américas',
    email: 'lizander@email.com',
    phone: '809-555-5555',
    github: 'https://github.com/lizander',
    linkedin: 'https://linkedin.com/in/lizander',
  };

  skills = ['Angular', 'Ionic', 'Flutter', 'TypeScript', 'REST APIs', 'Node.js'];
  currentYear = new Date().getFullYear();

  constructor() {
    addIcons({ mailOutline, callOutline, logoGithub, logoLinkedin, codeSlashOutline, globeOutline });
  }

  openLink(url: string) {
    window.open(url, '_blank');
  }

  callPhone(phone: string) {
    window.open(`tel:${phone}`);
  }

  sendEmail(email: string) {
    window.open(`mailto:${email}`);
  }
}
