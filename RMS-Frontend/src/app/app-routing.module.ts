import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { LoginComponent } from './basic/components/login/login.component';
import { SignupComponent } from './basic/components/signup/signup.component';
import { SignupCustomerComponent } from './basic/components/signup-customer/signup-customer.component';
import { SignupOwnerComponent } from './basic/components/signup-owner/signup-owner.component';
import { HomeComponent } from './basic/components/home/home.component';

const routes: Routes = [
  {path: '',redirectTo: 'home',pathMatch: 'full'},
  { path: 'login', component: LoginComponent },
  { path: 'register', component: SignupComponent },
  { path: 'signup-customer', component: SignupCustomerComponent },
  { path: 'signup-owner', component: SignupOwnerComponent },
  { path: 'home',component:HomeComponent},
  { path: 'customer', loadChildren: () => import('./customer/customer.module').then(m => m.CustomerModule) },
  { path: 'owner', loadChildren: () => import('./owner/owner.module').then(m => m.OwnerModule) }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
