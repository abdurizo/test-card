import { Injectable } from '@angular/core';
import { Card } from './card';

@Injectable({
  providedIn: 'root',
})
export class CardService {
  cards: Card[] = [
    {
            "id": 1,
            "title": "Nissan",
            "text": "5NPDH4AE1CH568079",
            "photo": "../assets/image/ASUS_Logo.png"
        },
        {
            "id": 2,
            "title": "Volkswagen",
            "text": "KL4CJESB6EB246448",
            "photo": "../assets/image/Apple-logo.png"
        },
        {
            "id": 3,
            "title": "GMC",
            "text": "1C3CC4FB8AN503644",
            "photo": "../assets/image/Xiaomi-Logo.png"
        },
        {
            "id": 4,
            "title": "Dodge",
            "text": "WAUSF98E08A488901",
            "photo": "../assets/image/1280px-PlayStation_logo.png"
        },
        {
            "id": 5,
            "title": "Toyota",
            "text": "WDDHF0EB3FB731424",
            "photo": "../assets/image/shivaki.png"
        },
        {
            "id": 6,
            "title": "Hyundai",
            "text": "KMHTC6AD4DU766591",
            "photo": "../assets/image/Samsung_Logo.png"
        },
        {
            "id": 7,
            "title": "Mitsubishi",
            "text": "5UXWX7C53EL069257",
            "photo": "../assets/image/iron-small-1.png"
        },
        {
            "id": 8,
            "title": "Volkswagen",
            "text": "WBASN4C54BC191283",
            "photo": "../assets/image/halal.png"
        },
        {
            "id": 9,
            "title": "Porsche",
            "text": "5J8TB4H31GL253254",
            "photo": "../assets/image/hairbrush.png"
        },
        {
            "id": 10,
            "title": "Ford",
            "text": "KNAGM4AD5F5477320",
            "photo": "../assets/image/photo_camera.png"
        }
  ];
  getCardById(id: number): Card | undefined {
    return this.cards.find((card) => card.id === id);
  }
  constructor() {}
}
