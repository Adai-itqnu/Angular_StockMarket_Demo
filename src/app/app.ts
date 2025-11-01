import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Navigation } from './navigation/navigation';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, Navigation],
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
})
export class App {
  title = 'Stock Market App';
}