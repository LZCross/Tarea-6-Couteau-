import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonContent, IonHeader, IonToolbar, IonTitle, IonButtons,
  IonMenuButton, IonItem, IonInput, IonButton, IonIcon,
  IonSpinner, IonCard, IonCardContent, IonBadge
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { searchOutline, playOutline, flashOutline } from 'ionicons/icons';
import { PokemonService, PokemonResponse } from '../../services/pokemon.service';

@Component({
  selector: 'app-pokemon',
  templateUrl: 'pokemon.page.html',
  styleUrls: ['pokemon.page.scss'],
  standalone: true,
  imports: [
    CommonModule, FormsModule,
    IonContent, IonHeader, IonToolbar, IonTitle, IonButtons,
    IonMenuButton, IonItem, IonInput, IonButton, IonIcon,
    IonSpinner, IonCard, IonCardContent, IonBadge
  ],
})
export class PokemonPage {
  pokemonName: string = '';
  pokemon: PokemonResponse | null = null;
  loading = false;
  error = '';
  playingSound = false;
  audioPlayer: HTMLAudioElement | null = null;

  constructor(private pokemonService: PokemonService) {
    addIcons({ searchOutline, playOutline, flashOutline });
  }

  search() {
    if (!this.pokemonName.trim()) return;
    this.loading = true;
    this.pokemon = null;
    this.error = '';

    this.pokemonService.getPokemon(this.pokemonName.trim()).subscribe({
      next: (data) => {
        this.pokemon = data;
        this.loading = false;
      },
      error: () => {
        this.error = `No se encontró el pokémon "${this.pokemonName}". Verifica el nombre.`;
        this.loading = false;
      }
    });
  }

  playSound() {
    if (!this.pokemon?.cries?.latest) return;

    if (this.audioPlayer) {
      this.audioPlayer.pause();
      this.audioPlayer = null;
    }

    this.audioPlayer = new Audio(this.pokemon.cries.latest);
    this.playingSound = true;

    this.audioPlayer.play().catch(() => {
      this.playingSound = false;
    });

    this.audioPlayer.onended = () => {
      this.playingSound = false;
    };
  }

  get pokemonImage(): string {
    return this.pokemon?.sprites?.other?.['official-artwork']?.front_default
      || this.pokemon?.sprites?.front_default
      || '';
  }

  get abilities(): string[] {
    return this.pokemon?.abilities?.map(a => a.ability.name) ?? [];
  }

  capitalize(str: string): string {
    return str.charAt(0).toUpperCase() + str.slice(1).replace(/-/g, ' ');
  }

  get typeColors(): { [key: number]: string } {
    return {
      1: '#A8A878', 2: '#C03028', 3: '#6890F0', 4: '#78C850',
      5: '#F08030', 6: '#98D8D8', 7: '#F8D030', 8: '#705898'
    };
  }
}
