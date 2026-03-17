import { Component, signal } from '@angular/core';

import { Maioridade } from './maioridade/maioridade';


@Component({
  selector: 'app-root',
  imports: [Maioridade ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('calculo-idade');
}
