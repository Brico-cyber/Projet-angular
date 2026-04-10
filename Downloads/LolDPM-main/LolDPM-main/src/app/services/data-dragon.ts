import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class DataDragon {
  private http = inject(HttpClient);
  private version = '16.6.1';

  getChampions(): Observable<any> {
    return this.http.get(
      `https://ddragon.leagueoflegends.com/cdn/${this.version}/data/fr_FR/champion.json`
    );
  }

  getProfileIconUrl(profileIconId: number): string {
    return `https://ddragon.leagueoflegends.com/cdn/${this.version}/img/profileicon/${profileIconId}.png`;
  }

  getChampionImageUrl(championName: string): string {
    return `https://ddragon.leagueoflegends.com/cdn/${this.version}/img/champion/${championName}.png`;
  }
}