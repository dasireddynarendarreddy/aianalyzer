import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink],
  template: `
    <header>
      <a routerLink="/">Dashboard</a>
      <a routerLink="/upload">Upload resume</a>
      <a routerLink="/setup">New interview</a>
    </header>
    <main><router-outlet /></main>`,
})
export class AppComponent {}