import { Component, inject } from '@angular/core';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButton,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonList,
  IonItem,
  IonLabel,
  IonInput,
} from '@ionic/angular/standalone';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

interface CepResponse {
  cep: string;
  logradouro: string;
  complemento: string;
  bairro: string;
  localidade: string;
  uf: string;
  ibge: string;
  gia: string;
  ddd: string;
  siafi: string;
  erro?: boolean;
}

@Component({
  selector: 'app-cep',
  standalone: true,
  templateUrl: './cep.page.html',
  styleUrls: ['./cep.page.scss'],
  imports: [
    CommonModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonButton,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    IonList,
    IonItem,
    IonLabel,
    IonInput,
    HttpClientModule,
    FormsModule,
    RouterLink,
  ],
})
export class CepPage {
  private http = inject(HttpClient);
  loading = false;
  error?: string;
  data?: CepResponse;
  cep: string = '';

  loadCep() {
    this.loading = true;
    this.error = undefined;
    const digits = (this.cep || '').replace(/\D/g, '');
    if (digits.length !== 8) {
      this.loading = false;
      this.data = undefined;
      this.error = 'CEP inválido. Digite 8 dígitos (ex: 01001000).';
      return;
    }
    this.http
      .get<CepResponse>(`https://viacep.com.br/ws/${digits}/json/`)
      .subscribe({
        next: (res) => {
          if ((res as CepResponse).erro) {
            this.data = undefined;
            this.error = 'CEP não encontrado.';
          } else {
            this.data = res;
          }
          this.loading = false;
        },
        error: () => {
          this.error = 'Falha ao buscar CEP';
          this.loading = false;
        },
      });

  
  }

  onModelChange(value: string) {
    const digits = (value || '').replace(/\D/g, '').slice(0, 8);
    this.cep = digits.length > 5 ? `${digits.slice(0, 5)}-${digits.slice(5)}` : digits;
  }

  onBlur() {
    const digits = (this.cep || '').replace(/\D/g, '');
    if (digits.length === 8) {
      this.loadCep();
    }
  }
}