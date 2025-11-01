import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Stock } from '../models/Stock';
import { StockItemComponent } from '../stock-item/stock-item.component';
import { StockDetailComponent } from '../stock-detail/stock-detail.component';
import { StockEditComponent } from '../stock-edit/stock-edit.component';
import { StockService } from '../services/StockService';

@Component({
  selector: 'stock-list',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    StockItemComponent,
    StockDetailComponent,
    StockEditComponent,
  ],
  templateUrl: './stock-list.component.html',
  styleUrls: ['./stock-list.component.css'],
})
export class StockListComponent implements OnInit {
  stocks: Stock[] = [];
  searchTerm = '';
  filtered: Stock[] = [];
  selectedDetail?: Stock;
  editing?: Stock;
  loading = false;
  error = '';

  constructor(private stockService: StockService, private router: Router) {}

  ngOnInit(): void {
    this.loadStocks();
  }

  private loadStocks() {
    this.loading = true;
    this.error = '';
    
    this.stockService.getStocks().subscribe({
      next: (stocks: Stock[]) => {
        console.log('Loaded stocks:', stocks);
        this.stocks = stocks;
        this.applyFilter();
        this.loading = false;
      },
      error: (error: Error) => {
        console.error('Error loading stocks:', error);
        this.error = 'Không thể tải danh sách cổ phiếu. Vui lòng kiểm tra lại server.';
        this.stocks = [];
        this.filtered = [];
        this.loading = false;
      },
    });
  }

  onFavorite(stock: Stock) {
    console.log('Toggle favorite for:', stock);
    
    if (!stock?.id) {
      console.error('Invalid stock for favorite update:', stock);
      return;
    }

    // Create updated stock object
    const updatedStock = {
      ...stock,
      favorite: !stock.favorite
    };

    this.stockService.updateStock(stock.id, updatedStock).subscribe({
      next: (edited: Stock) => {
        console.log('Favorite updated:', edited);
        this.loadStocks();
      },
      error: (error: Error) => {
        console.error('Error updating stock favorite:', error);
        this.error = 'Không thể cập nhật trạng thái yêu thích.';
      },
    });
  }

  onView(stock: Stock) {
    console.log('View stock:', stock);
    
    if (!stock) {
      console.error('Invalid stock for viewing');
      return;
    }
    
    this.editing = undefined;
    this.selectedDetail = stock;
  }

  onEdit(stock: Stock) {
    console.log('Edit stock:', stock);
    
    if (!stock) {
      console.error('Invalid stock for editing');
      return;
    }
    
    this.selectedDetail = undefined;
    this.editing = stock;
  }

  onDelete(stock: Stock) {
    console.log('Delete stock:', stock);
    
    if (!stock?.id) {
      console.error('Invalid stock for deletion:', stock);
      return;
    }

    const ok = confirm(`Bạn có chắc chắn muốn xóa cổ phiếu ${stock.name}?`);
    if (!ok) return;

    this.stockService.deleteStock(stock.id).subscribe({
      next: () => {
        console.log('Stock deleted successfully');
        this.selectedDetail = undefined;
        this.editing = undefined;
        this.loadStocks();
      },
      error: (error: Error) => {
        console.error('Error deleting stock:', error);
        this.error = 'Không thể xóa cổ phiếu.';
      },
    });
  }

  onSaveEdit(updated: Stock) {
    console.log('Save edit:', updated);
    
    if (!updated?.id) {
      console.error('Invalid stock for update:', updated);
      return;
    }

    this.stockService.updateStock(updated.id, updated).subscribe({
      next: (edited: Stock) => {
        console.log('Stock updated:', edited);
        this.editing = undefined;
        this.selectedDetail = edited;
        this.loadStocks();
      },
      error: (error: Error) => {
        console.error('Error updating stock:', error);
        this.error = 'Không thể cập nhật thông tin cổ phiếu.';
      },
    });
  }

  onCancelEdit() {
    console.log('Cancel edit');
    this.editing = undefined;
  }

  onSearch() {
    console.log('Search term:', this.searchTerm);
    this.applyFilter();
  }

  private applyFilter() {
    const term = this.searchTerm.toLowerCase().trim();
    
    if (!term) {
      console.log('No search term, showing all stocks');
      this.filtered = [...this.stocks];
      return;
    }

    console.log('Searching for:', term);
    
    this.filtered = this.stocks.filter(
      (stock) =>
        stock.name?.toLowerCase().includes(term) || 
        stock.code?.toLowerCase().includes(term)
    );
    
    console.log('Filtered results:', this.filtered);
    
  }

  trackByCode(index: number, stock: Stock) {
    return stock.id || stock.code;
  }
}