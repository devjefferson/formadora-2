# Aplicativo Ionic/Angular – Formadora 2

Um app simples feito com Ionic + Angular que demonstra:
- Navegação por tabs com uma tela de boas‑vindas.
- Consulta de CEP usando a API pública ViaCEP.
- Tela de identificação/perfil com avatar e informações.

## Tecnologias
- `@ionic/angular` 8 + Angular 20
- `Capacitor` para suporte multiplataforma
- `Ionicons` para ícones

## Como executar
1. Instale as dependências:
   ```bash
   npm install
   ```
2. Rode o servidor de desenvolvimento:
   ```bash
   npm start
   ```
3. Acesse no navegador: `http://localhost:4200/`

## Build de produção
```bash
npm run build
```
Os artefatos serão gerados em `dist/` conforme configuração do Angular.

## Estrutura (parcial)
```
src/app/
  tabs/              # Navegação principal (Tabs)
  tab1/              # Tela de boas-vindas
  cep/               # Consulta CEP (ViaCEP)
  perfil/            # Identificação do usuário
```

## Telas e trechos de código

### 1) Tabs (navegação)
Rota principal que organiza as telas em abas e rotas filhas.

Trecho: `src/app/tabs/tabs.routes.ts`
```ts
import { Routes } from '@angular/router';
import { TabsPage } from './tabs.page';

export const routes: Routes = [
  {
    path: 'tabs',
    component: TabsPage,
    children: [
      {
        path: 'tab1',
        loadComponent: () =>
          import('../tab1/tab1.page').then((m) => m.Tab1Page),
      },
      {
        path: '',
        redirectTo: '/tabs/tab1',
        pathMatch: 'full',
      },
    ],
  },
  {
    path: 'cep',
    loadComponent: () => import('../cep/cep.page').then((m) => m.CepPage),
  },
  {
    path: 'perfil',
    loadComponent: () => import('../perfil/perfil.page').then((m) => m.PerfilPage),
  },
  {
    path: '',
    redirectTo: '/tabs/tab1',
    pathMatch: 'full',
  },
];
```

Trecho: `src/app/tabs/tabs.page.html`
```html
<ion-tabs>
  <ion-tab-bar slot="bottom">
    <ion-tab-button tab="tab1" href="/tabs/tab1">
      <ion-icon aria-hidden="true" name="triangle"></ion-icon>
      <ion-label>Apresentação</ion-label>
    </ion-tab-button>
  </ion-tab-bar>
  </ion-tabs>
```

### 2) Tab1 (Boas‑vindas)
Tela inicial com um hero, avatar, e botões de navegação para CEP e Identificação.

Trecho: `src/app/tab1/tab1.page.html`
```html
<ion-header [translucent]="true">
  <ion-toolbar color="primary">
    <ion-title>
      Apresentação
    </ion-title>
  </ion-toolbar>
</ion-header>

<ion-content [fullscreen]="true" class="welcome-content">
  <ion-header collapse="condense">
    <ion-toolbar color="primary">
      <ion-title size="large">Apresentação</ion-title>
    </ion-toolbar>
  </ion-header>

  <section class="welcome-hero">
    <ion-avatar class="hero-avatar">
      <img src="assets/unisuam-logo-png_seeklogo-173327.png" alt="Avatar" />
    </ion-avatar>
    <h1>Bem-vindo!</h1>
    <p class="subtitle">Explore as funcionalidades do app</p>
  </section>

  <ion-card class="welcome-card">
    <ion-card-content>
      <p class="card-text">Escolha uma das opções abaixo:</p>
      <div class="button-group">
        <ion-button size="large" routerLink="/cep">
          <ion-icon slot="start" name="location-outline"></ion-icon>
          Página CEP
        </ion-button>
        <ion-button size="large" color="secondary" fill="outline" routerLink="/perfil">
          <ion-icon slot="start" name="person-circle-outline"></ion-icon>
          Identificação
        </ion-button>
      </div>
    </ion-card-content>
  </ion-card>
</ion-content>
```

Trecho (TS): `src/app/tab1/tab1.page.ts`
```ts
import { Component } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonButton, IonCardContent, IonCard, IonAvatar, IonIcon } from '@ionic/angular/standalone';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, IonButton, RouterLink, IonIcon, IonCardContent, IonCard, IonAvatar],
})
export class Tab1Page {}
```

### 3) CEP (ViaCEP)
Tela que busca dados de endereço a partir do CEP usando a API ViaCEP. Faz formatação do CEP, validação básica e exibe os dados em um card.

Trecho (HTML): `src/app/cep/cep.page.html`
```html
<ion-content [fullscreen]="true">
  <div style="padding: 16px; display: grid; gap: 12px;">
    <ion-item lines="none">
      <ion-label position="stacked">Digite o CEP</ion-label>
      <ion-input type="text" inputmode="numeric" placeholder="Ex: 01001000" maxlength="9"
        [(ngModel)]="cep" (ngModelChange)="onModelChange($event)" (ionBlur)="onBlur()" (keyup.enter)="loadCep()">
      </ion-input>
    </ion-item>
    <div style="display:flex; gap:12px; flex-wrap:wrap;">
      <ion-button (click)="loadCep()" [disabled]="loading">{{ loading ? 'Carregando...' : 'Buscar CEP' }}</ion-button>
      <ion-button routerLink="/tabs/tab1" color="medium">Voltar à Apresentação</ion-button>
    </div>

    <div *ngIf="error" style="color: var(--ion-color-danger);">{{ error }}</div>

    <ion-card *ngIf="data as d">
      <ion-card-header>
        <ion-card-title>Dados do CEP: {{ d.cep }}</ion-card-title>
      </ion-card-header>
      <ion-card-content>
        <ion-list>
          <ion-item><ion-label><strong>Logradouro:</strong> {{ d.logradouro }}</ion-label></ion-item>
          <ion-item><ion-label><strong>Bairro:</strong> {{ d.bairro }}</ion-label></ion-item>
          <ion-item><ion-label><strong>Cidade:</strong> {{ d.localidade }}</ion-label></ion-item>
          <ion-item><ion-label><strong>UF:</strong> {{ d.uf }}</ion-label></ion-item>
          <ion-item><ion-label><strong>DDD:</strong> {{ d.ddd }}</ion-label></ion-item>
        </ion-list>
      </ion-card-content>
    </ion-card>
    <div style="display:flex; gap:12px; flex-wrap:wrap;">
      <ion-button routerLink="/perfil" color="secondary">Ir para Identificação</ion-button>
    </div>
  </div>
</ion-content>
```

Trecho (TS): `src/app/cep/cep.page.ts`
```ts
import { Component, inject } from '@angular/core';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonButton, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonList, IonItem, IonLabel, IonInput } from '@ionic/angular/standalone';

interface CepResponse { cep: string; logradouro: string; complemento: string; bairro: string; localidade: string; uf: string; ibge: string; gia: string; ddd: string; siafi: string; erro?: boolean; }

@Component({
  selector: 'app-cep',
  standalone: true,
  templateUrl: './cep.page.html',
  styleUrls: ['./cep.page.scss'],
  imports: [CommonModule, IonHeader, IonToolbar, IonTitle, IonContent, IonButton, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonList, IonItem, IonLabel, IonInput, HttpClientModule, FormsModule, RouterLink],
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
    this.http.get<CepResponse>(`https://viacep.com.br/ws/${digits}/json/`).subscribe({
      next: (res) => {
        if (res.erro) { this.data = undefined; this.error = 'CEP não encontrado.'; } else { this.data = res; }
        this.loading = false;
      },
      error: () => { this.error = 'Falha ao buscar CEP'; this.loading = false; },
    });
  }

  onModelChange(value: string) {
    const digits = (value || '').replace(/\D/g, '').slice(0, 8);
    this.cep = digits.length > 5 ? `${digits.slice(0, 5)}-${digits.slice(5)}` : digits;
  }

  onBlur() {
    const digits = (this.cep || '').replace(/\D/g, '');
    if (digits.length === 8) { this.loadCep(); }
  }
}
```

### 4) Perfil (Identificação)
Tela estática de identificação com avatar e informações da turma.

Trecho (HTML): `src/app/perfil/perfil.page.html`
```html
<ion-content [fullscreen]="true">
  <div style="padding: 16px; display: grid; gap: 12px;">
    <ion-card>
      <ion-card-header>
        <ion-card-title>Nome: Jefferson Fonseca</ion-card-title>
      </ion-card-header>
      <ion-card-content>
        <div style="display:flex; align-items:center; gap:12px;">
          <ion-avatar>
            <ion-img src="../assets/1708863885079.jpeg" alt="Foto de identificação"></ion-img>
          </ion-avatar>
          <div>
            <p><strong>Código de turma:</strong><br/>(2025-2-PAS23103-CG-ADS0301N)</p>
            <p><strong>Unidade:</strong> Campo Grande</p>
            <p><strong>Turno:</strong> Noite</p>
          </div>
        </div>
      </ion-card-content>
    </ion-card>

    <div style="display:flex; gap:12px; flex-wrap:wrap;">
      <ion-button routerLink="/cep">Ir para Página CEP</ion-button>
      <ion-button routerLink="/tabs/tab1" color="medium">Voltar à Apresentação</ion-button>
    </div>
  </div>
</ion-content>
```

Trecho (TS): `src/app/perfil/perfil.page.ts`
```ts
import { Component } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonAvatar, IonImg, IonButton } from '@ionic/angular/standalone';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-perfil',
  standalone: true,
  templateUrl: './perfil.page.html',
  styleUrls: ['./perfil.page.scss'],
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonAvatar, IonImg, IonButton, RouterLink],
})
export class PerfilPage {}
```

## Observações
- O layout da Tab1 foi melhorado com um hero, avatar e botões com ícones.
- Os estilos da Tab1 (arquivo `tab1.page.scss`) definem fundo em degradê, avatar com borda e agrupamento de botões.
- A consulta de CEP usa a API pública ViaCEP sem necessidade de chave.

## Licença
Projeto educacional. Sem licença específica definida.