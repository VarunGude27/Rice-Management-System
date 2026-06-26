import { Component } from '@angular/core';
import { Router } from '@angular/router';

import {
  FormBuilder,
  FormGroup,
  Validators
} from '@angular/forms';

import {
  NzNotificationService
} from 'ng-zorro-antd/notification';

import { AuthService } from '../../service/auth/auth.service';

import { UserStorageService }
from '../../service/storage/user-storage.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})

export class LoginComponent {

  loginForm!: FormGroup;

  passwordVisible = false;

  constructor(

    private fb: FormBuilder,

    private router: Router,

    private notification: NzNotificationService,

    private authService: AuthService,

    private userStorageService: UserStorageService

  ) {

    this.loginForm = this.fb.group({

      email: [
        '',
        [
          Validators.required,
          Validators.email
        ]
      ],

      password: [
        '',
        [
          Validators.required
        ]
      ]
    });
  }



  // ================= SHOW / HIDE PASSWORD =================

  togglePassword(): void {

    this.passwordVisible = !this.passwordVisible;
  }



  // ================= LOGIN =================

  submitForm(): void {

    if (this.loginForm.invalid) {

      this.notification.error(
        'ERROR',
        'Please Fill All Fields',
        {
          nzDuration: 3000
        }
      );

      return;
    }

    this.authService.login(

      this.loginForm.get('email')!.value,

      this.loginForm.get('password')!.value

    ).subscribe({

      next: (res) => {

        console.log(res);

        // ================= SUCCESS =================

        this.notification.success(
          'SUCCESS',
          'Login Successful!',
          {
            nzDuration: 3000
          }
        );

        // ================= ROLE BASED REDIRECT =================

        if (UserStorageService.isCustomerLoggedIn()) {

          this.router.navigateByUrl(
            '/customer/dashboard'
          );
        }

        else if (UserStorageService.isOwnerLoggedIn()) {

          this.router.navigateByUrl(
            '/add-rice'
          );
        }

        else {

          this.router.navigateByUrl('/');
        }
      },

      error: (error) => {

        console.log(error);

        // ================= ERROR =================

        this.notification.error(
          'ERROR',
          'Bad Credentials',
          {
            nzDuration: 5000
          }
        );
      }
    });
  }
}