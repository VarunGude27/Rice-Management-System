import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { OwnerComponent } from './owner.component';
import { AddRiceComponent } from './Pages/add-rice/add-rice.component';

const routes: Routes = [
  
  {path: 'add-rice', component : AddRiceComponent }

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class OwnerRoutingModule { }
