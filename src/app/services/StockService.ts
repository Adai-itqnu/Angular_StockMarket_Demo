import { Injectable } from '@angular/core';
import { Stock } from '../models/Stock';
import { Observable, BehaviorSubject } from 'rxjs';
import { map } from 'rxjs/operators';
import { HttpService } from './http-service';

@Injectable({
  providedIn: 'root',
})
export class StockService {
  private stocks$ = new BehaviorSubject<Stock[]>([]);

  constructor(private httpService: HttpService) {
    this.loadStocks();
  }

  private loadStocks(): void {
    this.httpService.getStocks().subscribe({
      next: (stocks) => {
        const stockObjects = stocks.map(stock => Stock.fromJson(stock));
        this.stocks$.next(stockObjects);
      },
      error: (err) => console.error('Error loading stocks:', err)
    });
  }

  getStocks(): Observable<Stock[]> {
    return this.stocks$.asObservable();
  }

  refreshStocks(): void {
    this.loadStocks();
  }

  createStock(stock: Stock): Observable<Stock> {
    return new Observable(observer => {
      const stockData = stock.toCreateJson();
      this.httpService.postStock(stockData).subscribe({
        next: (newStock) => {
          this.loadStocks();
          observer.next(Stock.fromJson(newStock));
          observer.complete();
        },
        error: (err) => observer.error(err)
      });
    });
  }

  updateStock(id: number, stock: Partial<Stock>): Observable<Stock> {
    if (!id) {
      return new Observable(observer => {
        observer.error(new Error('Invalid stock ID'));
      });
    }

    return new Observable(observer => {
      this.httpService.putStock(id, stock).subscribe({
        next: (updatedStock) => {
          this.loadStocks();
          observer.next(Stock.fromJson(updatedStock));
          observer.complete();
        },
        error: (err) => observer.error(err)
      });
    });
  }

  deleteStock(id: number): Observable<void> {
    if (!id) {
      return new Observable(observer => {
        observer.error(new Error('Invalid stock ID'));
      });
    }
    
    return new Observable(observer => {
      this.httpService.deleteStock(id).subscribe({
        next: () => {
          this.loadStocks();
          observer.next();
          observer.complete();
        },
        error: (err) => observer.error(err)
      });
    });
  }

  searchStocks(term: string): Observable<Stock[]> {
    return this.httpService.searchStocks(term).pipe(
      map(stocks => stocks.map(stock => Stock.fromJson(stock)))
    );
  }
  
  getStockById(id: number): Observable<Stock> {
    if (!id) {
      return new Observable(observer => {
        observer.error(new Error('Invalid stock ID'));
      });
    }
    return this.httpService.getStockById(id).pipe(
      map(stock => Stock.fromJson(stock))
    );
  }
}