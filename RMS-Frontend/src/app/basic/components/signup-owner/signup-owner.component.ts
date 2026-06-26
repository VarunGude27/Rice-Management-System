import { Component } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { AuthService } from '../../service/auth/auth.service';
import { NzNotificationService } from 'ng-zorro-antd/notification';

@Component({
  selector: 'app-signup-owner',
  templateUrl: './signup-owner.component.html',
  styleUrls: ['./signup-owner.component.scss']
})
export class SignupOwnerComponent {

  signupForm!: FormGroup;
  passwordVisible = false;
  confirmPasswordVisible = false;
  isSpinning = false;

  constructor(private fb: FormBuilder,
    private authService: AuthService,
    private notfication: NzNotificationService
  ) {

    this.signupForm = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phoneNumber: ['', [Validators.required, Validators.pattern('[0-9]{10}')]],
      password: ['', Validators.required],
      confirmPassword: ['', Validators.required]
    });
  }

  submitForm() {

    if (this.signupForm.valid) {

      this.isSpinning = true;

      const signupData = {
        firstName: this.signupForm.value.firstName,
        lastName: this.signupForm.value.lastName,
        email: this.signupForm.value.email,
        phoneNumber: this.signupForm.value.phoneNumber,
        password: this.signupForm.value.password,
        confirmPassword: this.signupForm.value.confirmPassword
      };
      this.authService.registerOwner(signupData).subscribe({
        next: (res) => {
          console.log("Signup Success", res);
          this.notfication.success(
            'Signup Successful',
            'Your Account has been Created Successfully!'
          )
          this.isSpinning = false;
        },
        error: (err) => {
          console.log(err);

          this.notfication.error(
            'Signup Failed',
            err.error || 'Something went wrong'
          );

          this.isSpinning = false;
        }
      });
    }
    else {
      Object.values(this.signupForm.controls).forEach(contro1 => {
        contro1.markAsDirty();
        contro1.updateValueAndValidity();
      });
    }
  }
}
