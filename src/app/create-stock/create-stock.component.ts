import { Component, EventEmitter, Output } from '@angular/core';
import {
  FormsModule,
  ReactiveFormsModule,
  FormBuilder,
  FormGroup,
  Validators,
} from '@angular/forms';
import { CommonModule, NgClass } from '@angular/common';
import { Router } from '@angular/router';
import { Stock } from '../models/Stock';
import { StockService } from '../services/StockService';
import { HttpService } from '../services/http-service';

@Component({
  selector: 'create-stock',
  standalone: true,
  templateUrl: './create-stock.component.html',
  styleUrls: ['./create-stock.component.css'],
  imports: [FormsModule, NgClass, ReactiveFormsModule, CommonModule],
})
export class CreateStockComponent {
  stockForm: FormGroup;

  @Output() created = new EventEmitter<Stock>();

  constructor(private fb: FormBuilder, private stockService: StockService, private router: Router) {
    this.stockForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(15)]],
      code: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(5)]],
      price: [0, [Validators.required, Validators.min(1)]],
      exchange: ['NASDAQ', Validators.required],
      confirm: [false, Validators.requiredTrue],
    });
  }
  // Lấy dữ liệu từ các control
  get name() {
    return this.stockForm.get('name');
  }
  get code() {
    return this.stockForm.get('code');
  }
  get price() {
    return this.stockForm.get('price');
  }
  get exchange() {
    return this.stockForm.get('exchange');
  }
  get confirm() {
    return this.stockForm.get('confirm');
  }

  onCreate() {
    if (this.stockForm.valid) {
      const { name, code, price, exchange } = this.stockForm.value;
      const newStock = new Stock(
        name,
        code,
        Number(price),
        Number(price), // previousPrice is same as initial price
        exchange
      );
      newStock.favorite = false;

      this.stockService.createStock(newStock).subscribe({
        next: (created: Stock) => {
          this.created.emit(created);
          this.stockForm.reset({
            name: '',
            code: '',
            price: 0,
            exchange: 'NASDAQ',
            confirm: false,
          });
          // Chuyển hướng về danh sách cổ phiếu sau khi tạo thành công
          this.router.navigate(['/stock-list']);
        },
        error: (error: Error) => {
          console.error('Error creating stock:', error);
          // Có thể thêm xử lý lỗi ở đây
        },
      });
    }
  }
}
