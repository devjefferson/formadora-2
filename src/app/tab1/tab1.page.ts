import { Component } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonButton, IonCardContent,   IonCard, IonAvatar } from '@ionic/angular/standalone';
import { RouterLink } from '@angular/router';
import { IonIcon } from '@ionic/angular/standalone';



@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, IonButton, RouterLink, IonIcon, IonCardContent, IonCard, IonAvatar],
})
export class Tab1Page {
  constructor() {}
}
