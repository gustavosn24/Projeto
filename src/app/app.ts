import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = "Gustavo";

  protected readonly disciplinas: any[] = [];

  constructor() {
    this.disciplinas = [
      {
        nome: "PPI",
        docente: "Bruno",
        ch: "120"
      },

      {
        nome: "Biologia",
        docente: "Andrea",
        ch: "120"
      },

      {
        nome: "SO",
        docente: "Siqueira",
        ch: "120"
      },

      {
        nome: "POO",
        docente: "Giva",
        ch: "120"
      }
    ]
    
  }
}
