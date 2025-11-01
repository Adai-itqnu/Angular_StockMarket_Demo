import { Routes } from '@angular/router';
import { StockListComponent } from './stock-list/stock-list.component';
import { CreateStockComponent } from './create-stock/create-stock.component';
import { StockDetailComponent } from './stock-detail/stock-detail.component';
import { LoginComponent } from './Login/login.component';
import { RegisterComponent } from './Register/register.component';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'stock-list', component: StockListComponent },
  { path: 'create', component: CreateStockComponent },
  { path: 'stock/:id', component: StockDetailComponent },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent }
];
