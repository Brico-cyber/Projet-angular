import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-rank-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './rank-card.html',
})
export class RankCard {
  @Input() rank: any;
  @Input() label: string = '';

  getWinrate(): number {
    if (!this.rank) return 0;
    return Math.round((this.rank.wins / (this.rank.wins + this.rank.losses)) * 100);
  }
}