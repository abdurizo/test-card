import { Component } from '@angular/core';
import { CardService } from '../card.service';
import { Card } from '../card';

@Component({
  selector: 'home',
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent {
  cards!: Card[];
  constructor(private cardService: CardService) {
    this.cards = cardService.cards;
  }
}
