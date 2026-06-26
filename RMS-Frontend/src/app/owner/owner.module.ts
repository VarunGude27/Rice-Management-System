import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { OwnerRoutingModule } from './owner-routing.module';
import { OwnerComponent } from './owner.component';

import { NzLayoutModule } from "ng-zorro-antd/layout";
import { NzCardModule } from "ng-zorro-antd/card";
import { DemoNgZorroAntdModule } from '../DemoNgZorroAntdModule';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AddRiceComponent } from './Pages/add-rice/add-rice.component';


@NgModule({
  declarations: [
    AddRiceComponent,
    OwnerComponent
  ],
  imports: [
    CommonModule,
    OwnerRoutingModule,
    NzLayoutModule,
    FormsModule,
    DemoNgZorroAntdModule,
    NzCardModule,
    ReactiveFormsModule
]
})
export class OwnerModule { }
