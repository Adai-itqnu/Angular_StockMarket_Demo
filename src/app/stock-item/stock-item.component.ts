import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Stock } from '../models/Stock';

@Component({
  selector: 'stock-item',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './stock-item.component.html',
  styleUrls: ['./stock-item.component.css'],
})
export class StockItemComponent {
  @Input() stock!: Stock;

  @Output() favorite = new EventEmitter<Stock>();
  @Output() view = new EventEmitter<Stock>();
  @Output() edit = new EventEmitter<Stock>();
  @Output() delete = new EventEmitter<Stock>();

  constructor(private router: Router) {}

  onToggleFavorite() {
    console.log('Favorite clicked:', this.stock);
    this.favorite.emit(this.stock);
  }
  
  onView() {
    console.log('View clicked:', this.stock);
    this.view.emit(this.stock);
  }
  
  onEdit() {
    console.log('Edit clicked:', this.stock);
    this.edit.emit(this.stock);
  }
  
  onDelete() {
    console.log('Delete clicked:', this.stock);
    this.delete.emit(this.stock);
  }
}