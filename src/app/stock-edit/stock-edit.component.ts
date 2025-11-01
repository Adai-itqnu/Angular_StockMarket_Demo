import { Component, EventEmitter, Input, Output, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Stock } from '../models/Stock';

@Component({
  selector: 'stock-edit',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './stock-edit.component.html',
  styleUrls: ['./stock-edit.component.css'],
})
export class StockEditComponent implements OnChanges {
  @Input() stock!: Stock;
  @Output() save = new EventEmitter<Stock>();
  @Output() cancel = new EventEmitter<void>();

  newPrice?: number;

  ngOnChanges(changes: SimpleChanges) {
    if (changes['stock'] && this.stock) {
      this.newPrice = this.stock.price;
      console.log('Edit component loaded with stock:', this.stock);
    }
  }

  onSave() {
    console.log('Save clicked, newPrice:', this.newPrice);
    
    const price = Number(this.newPrice);
    if (isNaN(price) || price <= 0) {
      alert('Vui lòng nhập giá hợp lệ (> 0)');
      return;
    }

    // Create updated stock with new price
    const updated = {
      ...this.stock,
      price: price,
      previousPrice: this.stock.price // Keep old price as previousPrice
    };

    console.log('Emitting updated stock:', updated);
    this.save.emit(updated as Stock);
  }

  onCancel() {
    console.log('Cancel clicked');
    this.cancel.emit();
  }
}