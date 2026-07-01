import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface PokemonAbility {
  ability: { name: string; url: string };
  is_hidden: boolean;
  slot: number;
}

export interface PokemonSprites {
  front_default: string;
  other: {
    'official-artwork': { front_default: string };
  };
}

export interface PokemonCry {
  latest: string;
  legacy: string;
}

export interface PokemonResponse {
  id: number;
  name: string;
  base_experience: number;
  abilities: PokemonAbility[];
  sprites: PokemonSprites;
  cries: PokemonCry;
  height: number;
  weight: number;
}

@Injectable({ providedIn: 'root' })
export class PokemonService {
  private apiUrl = 'https://pokeapi.co/api/v2/pokemon';

  constructor(private http: HttpClient) {}

  getPokemon(name: string): Observable<PokemonResponse> {
    return this.http.get<PokemonResponse>(`${this.apiUrl}/${name.toLowerCase().trim()}`);
  }
}
