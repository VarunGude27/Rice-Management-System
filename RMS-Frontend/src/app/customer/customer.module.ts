import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CustomerRoutingModule } from './customer-routing.module';
import { CustomerComponent } from './customer.component';
import { DashboardComponent } from './Pages/dashboard/dashboard.component';
import { DemoNgZorroAntdModule } from '../DemoNgZorroAntdModule';
import { BrowseRiceComponent } from './Pages/browse-rice/browse-rice.component';
import { ReactiveFormsModule } from '@angular/forms';
import { NzLayoutModule } from 'ng-zorro-antd/layout';
import { NzCardModule } from "ng-zorro-antd/card";
import { NzProgressModule } from "ng-zorro-antd/progress";


@NgModule({
  declarations: [
    CustomerComponent,
    DashboardComponent,
    BrowseRiceComponent
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    NzLayoutModule,
    DemoNgZorroAntdModule,
    CustomerRoutingModule,
    NzCardModule,
    NzProgressModule
]
})
export class CustomerModule { }
