import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Stock } from '../models/Stock';
import { StockService } from '../services/StockService';

@Component({
  selector: 'stock-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './stock-detail.component.html',
  styleUrls: ['./stock-detail.component.css'],
})
export class StockDetailComponent implements OnChanges {
  @Input() code?: string;
  @Input() stock?: Stock;

  loading = false;
  error = '';

  constructor(private stockService: StockService) {}

  ngOnChanges(changes: SimpleChanges) {
    console.log('Stock detail changes:', changes);
    console.log('Current stock:', this.stock);
    
    // If stock is provided directly, use it
    if (changes['stock'] && this.stock) {
      console.log('Displaying stock:', this.stock);
      this.error = '';
      return;
    }
    
    // Otherwise, try to load by code
    if (!this.stock && this.code) {
      this.loading = true;
      this.error = '';
      
      this.stockService.getStocks().subscribe({
        next: (stocks) => {
          const found = stocks.find((s) => s.code === this.code);
          if (found) {
            this.stock = found;
            console.log('Found stock by code:', found);
          } else {
            this.error = 'Không tìm thấy cổ phiếu';
            console.log('Stock not found with code:', this.code);
          }
          this.loading = false;
        },
        error: (error: Error) => {
          console.error('Error loading stock details:', error);
          this.error = 'Không tải được chi tiết';
          this.loading = false;
        },
      });
    }
  }
}