import { Component, Input, } from '@angular/core';
import { Card } from '../card';


/**
 *
 */
@Component({
  selector: 'card',
  templateUrl: './card.component.html',
  styleUrl: './card.component.css',
})
export class CardComponent {
  @Input()
  card!: Card;
}
