import { Injectable } from '@angular/core';

import {
  HttpClient,
  HttpResponse
} from '@angular/common/http';

import {
  map,
  Observable
} from 'rxjs';

import { UserStorageService }
from '../storage/user-storage.service';

const BASIC_URL = 'http://localhost:8080/';

export const AUTH_HEADER = 'Authorization';

@Injectable({
  providedIn: 'root'
})

export class AuthService {

  constructor(

    private http: HttpClient,

    private userStorageService: UserStorageService

  ) { }



  // ================= OWNER REGISTER =================

  registerOwner(
    signupRequestDTO: any
  ): Observable<any> {

    return this.http.post(

      BASIC_URL + "owner/sign-up",

      signupRequestDTO
    );
  }



  // ================= CUSTOMER REGISTER =================

  registerCustomer(
    signupRequestDTO: any
  ): Observable<any> {

    return this.http.post(

      BASIC_URL + "customer/sign-up",

      signupRequestDTO
    );
  }



  // ================= LOGIN =================

  login(email: string, password: string) {

    return this.http.post(

      BASIC_URL + "authenticate",

      {
        email: email,
        password: password
      },

      {
        observe: 'response'
      }

    ).pipe(

      map((res: HttpResponse<any>) => {

        console.log("Login Response:", res);

        // ================= SAVE USER =================

        this.userStorageService.saveUser(
          res.body
        );



        // ================= GET TOKEN =================

        const bearerToken =
          res.headers.get(AUTH_HEADER);



        if (bearerToken) {

          const token =
            bearerToken.startsWith('Bearer ')

              ? bearerToken.substring(7)

              : bearerToken;

          console.log("JWT Token:", token);



          // ================= SAVE TOKEN =================

          this.userStorageService.saveToken(
            token
          );
        }

        return res.body;
      })
    );
  }
}