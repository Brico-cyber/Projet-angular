import { Component, Input, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataDragon } from '../../services/data-dragon';

@Component({
  selector: 'app-mastery-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './mastery-card.html',
})
export class MasteryCard {
  @Input() mastery: any;
  dataDragon = inject(DataDragon);
}