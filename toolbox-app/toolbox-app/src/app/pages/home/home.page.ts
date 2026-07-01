import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import {
  IonContent, IonHeader, IonToolbar, IonTitle, IonButtons,
  IonMenuButton, IonGrid, IonRow, IonCol, IonCard, IonCardContent, IonIcon
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import {
  maleFemaleOutline, personOutline, schoolOutline, cloudOutline,
  logoOctocat, logoWordpress, informationCircleOutline
} from 'ionicons/icons';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonContent, IonHeader, IonToolbar, IonTitle, IonButtons,
    IonMenuButton, IonGrid, IonRow, IonCol, IonCard, IonCardContent, IonIcon
  ],
})
export class HomePage {
  tools = [
    { title: 'Género',        icon: 'male-female-outline', route: '/gender',     color: '#1565C0', emoji: '👤' },
    { title: 'Edad',          icon: 'person-outline',      route: '/age',        color: '#43A047', emoji: '🎂' },
    { title: 'Universidades', icon: 'school-outline',      route: '/university', color: '#3949AB', emoji: '🎓' },
    { title: 'Clima RD',      icon: 'cloud-outline',       route: '/weather',    color: '#0097A7', emoji: '🌦️' },
    { title: 'Pokémon',       icon: 'logo-octocat',        route: '/pokemon',    color: '#E53935', emoji: '⚡' },
    { title: 'Noticias',      icon: 'logo-wordpress',      route: '/wordpress',  color: '#7C4DFF', emoji: '📰' },
    { title: 'Acerca de',     icon: 'information-circle-outline', route: '/about', color: '#FF6F00', emoji: '👨‍💻' },
  ];

  constructor(private router: Router) {
    addIcons({
      maleFemaleOutline, personOutline, schoolOutline, cloudOutline,
      logoOctocat, logoWordpress, informationCircleOutline
    });
  }

  goTo(route: string) {
    this.router.navigate([route]);
  }
}
