import { Routes } from '@angular/router';
import { Login } from './Feature/Auth/login/login';
import { Register } from './Feature/Auth/register/register';

export const routes: Routes = [
  {
    path: 'login', component: Login
  },
  {
    path: 'register', component: Register
  },
];
