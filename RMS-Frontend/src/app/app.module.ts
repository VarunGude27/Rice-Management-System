import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { NZ_I18N } from 'ng-zorro-antd/i18n';
import { en_US } from 'ng-zorro-antd/i18n';
import { registerLocaleData } from '@angular/common';
import en from '@angular/common/locales/en';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { DemoNgZorroAntdModule } from './DemoNgZorroAntdModule';
import { LoginComponent } from './basic/components/login/login.component';
import { NzLayoutModule } from "ng-zorro-antd/layout";
import { NzCardModule } from 'ng-zorro-antd/card';
import { NzProgressModule } from 'ng-zorro-antd/progress';
import { SignupComponent } from './basic/components/signup/signup.component';
import { NzCarouselModule } from 'ng-zorro-antd/carousel';
import { HomeComponent } from './basic/components/home/home.component';
import { SignupCustomerComponent } from './basic/components/signup-customer/signup-customer.component';
import { SignupOwnerComponent } from './basic/components/signup-owner/signup-owner.component';
import { CustomerModule } from './customer/customer.module';
import { OwnerModule } from './owner/owner.module';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { JwtInterceptor } from './interceptors/jwt.interceptor';

registerLocaleData(en);

@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    HomeComponent,
    SignupComponent,
    SignupOwnerComponent,
    SignupCustomerComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule,
    NzCarouselModule,
    HttpClientModule,
    CustomerModule,
    OwnerModule,
    DemoNgZorroAntdModule,
    BrowserAnimationsModule,
    NzCardModule,
    NzLayoutModule,
    NzProgressModule
],
  providers: [
      {
    provide: HTTP_INTERCEPTORS,
    useClass: JwtInterceptor,
    multi: true
  },
    { provide: NZ_I18N, useValue: en_US }
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
