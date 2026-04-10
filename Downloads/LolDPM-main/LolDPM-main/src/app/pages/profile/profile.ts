import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { switchMap, forkJoin } from 'rxjs';
import { CommonModule } from '@angular/common';
import { RiotApiService } from '../../services/riot-api';
import { DataDragon } from '../../services/data-dragon';
import { RankCard } from '../../components/rank-card/rank-card';
import { MasteryCard } from '../../components/mastery-card/mastery-card';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, RankCard, MasteryCard],
  templateUrl: './profile.html',
})
export class Profile implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private riotApi = inject(RiotApiService);
  dataDragon = inject(DataDragon);

  summoner: any = null;
  ranks: any[] = [];
  masteries: any[] = [];
  puuid: string = '';
  loading = true;
  error = '';

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      const name = params.get('name')!;
      const tag = params.get('tag')!;

      this.riotApi.getAccountByRiotId(name, tag).pipe(
        switchMap(account => {
          this.puuid = account.puuid;
          return this.riotApi.getSummonerByPuuid(account.puuid);
        }),
        switchMap(summoner => {
          this.summoner = summoner;
          return forkJoin({
            ranks: this.riotApi.getRanks(summoner.id),
            masteries: this.riotApi.getTopMasteries(this.puuid),
            champions: this.dataDragon.getChampions(),
          });
        })
      ).subscribe({
        next: ({ ranks, masteries, champions }) => {
          this.ranks = ranks;
          const championMap: any = Object.values(champions.data).reduce((acc: any, champ: any) => {
            acc[champ.key] = champ.id;
            return acc;
          }, {});
          this.masteries = masteries.map((m: any) => ({
            ...m,
            championName: championMap[m.championId],
          }));
          this.loading = false;
        },
        error: () => {
          this.error = 'Joueur introuvable ou erreur API.';
          this.loading = false;
        }
      });
    });
  }

  getSoloRank() {
    return this.ranks.find(r => r.queueType === 'RANKED_SOLO_5x5');
  }

  getFlexRank() {
    return this.ranks.find(r => r.queueType === 'RANKED_FLEX_SR');
  }

  goToMatches() {
    const p = this.route.snapshot.params;
    this.router.navigate(['/summoner/euw', p['name'], p['tag'], 'matches']);
  }
}