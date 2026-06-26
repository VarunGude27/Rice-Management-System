import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CustomerComponent } from './customer.component';
import { DashboardComponent } from './Pages/dashboard/dashboard.component';
import { BrowseRiceComponent } from './Pages/browse-rice/browse-rice.component';

const routes: Routes = [
  {path: 'Customer', component: CustomerComponent},
  {path: 'dashboard',component:DashboardComponent},
  {path: 'BrowseRice',component:BrowseRiceComponent},
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CustomerRoutingModule { 
}
