import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './header/header';
import { Dashboard } from './dashboard/dashboard';
import { FooterComponent } from './footer-component/footer-component';
import { CleaningCarouselComponent } from './cleaning-carousel-component/cleaning-carousel-component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Header, Dashboard,FooterComponent,CleaningCarouselComponent,CommonModule],
  template: `
    <app-header></app-header>
    <app-dashboard></app-dashboard>
    <app-cleaning-carousel></app-cleaning-carousel>
   <app-footer-component></app-footer-component>

  `,
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('home-mate');
}
