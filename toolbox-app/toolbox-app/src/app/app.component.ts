import { Component } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import {
  IonApp, IonSplitPane, IonMenu, IonContent, IonList, IonItem,
  IonIcon, IonLabel, IonRouterOutlet, IonMenuToggle
} from '@ionic/angular/standalone';
import { CommonModule } from '@angular/common';
import { addIcons } from 'ionicons';
import {
  homeOutline, maleFemaleOutline, personOutline, schoolOutline,
  cloudOutline, logoOctocat, logoWordpress, informationCircleOutline,
  constructOutline
} from 'ionicons/icons';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: true,
  imports: [
    CommonModule, RouterLink, RouterLinkActive,
    IonApp, IonSplitPane, IonMenu, IonContent, IonList, IonItem,
    IonIcon, IonLabel, IonRouterOutlet, IonMenuToggle
  ],
})
export class AppComponent {
  public appPages = [
    { title: 'Inicio',        url: '/home',       icon: 'home-outline' },
    { title: 'Género',        url: '/gender',     icon: 'male-female-outline' },
    { title: 'Edad',          url: '/age',        icon: 'person-outline' },
    { title: 'Universidades', url: '/university', icon: 'school-outline' },
    { title: 'Clima RD',      url: '/weather',    icon: 'cloud-outline' },
    { title: 'Pokémon',       url: '/pokemon',    icon: 'logo-octocat' },
    { title: 'Noticias',      url: '/wordpress',  icon: 'logo-wordpress' },
    { title: 'Acerca de',     url: '/about',      icon: 'information-circle-outline' },
  ];

  constructor(private router: Router) {
    addIcons({
      homeOutline, maleFemaleOutline, personOutline, schoolOutline,
      cloudOutline, logoOctocat, logoWordpress, informationCircleOutline,
      constructOutline
    });
  }

  navigate(url: string) {
    this.router.navigate([url]);
  }
}
