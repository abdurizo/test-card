import { Component, Input } from '@angular/core';
import { Card } from '../card';
import { ActivatedRoute } from '@angular/router';
import { CardService } from '../card.service';

@Component({
  selector: 'app-details',
  templateUrl: './details.component.html',
  styleUrl: './details.component.css',
})
export class DetailsComponent {
  card?: Card;

  constructor(private route: ActivatedRoute, private cardService: CardService) {
    const cardId: string = (this.route.snapshot.paramMap.get('id'))!;
    this.card = this.cardService.getCardById(+cardId);
  }
}
