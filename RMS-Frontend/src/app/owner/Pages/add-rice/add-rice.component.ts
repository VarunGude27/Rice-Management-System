import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { NzMessageService } from 'ng-zorro-antd/message';
import { RiceService } from '../../Services/rice.service';

@Component({
  selector: 'app-add-rice',
  templateUrl: './add-rice.component.html',
  styleUrls: ['./add-rice.component.scss']
})
export class AddRiceComponent implements OnInit{

  riceForm!: FormGroup;

  imagePreview: string | ArrayBuffer | null = null;

  constructor(
    private fb: FormBuilder,
    private riceService : RiceService,
    private message: NzMessageService
  ) { }

  ngOnInit(): void {

    this.riceForm = this.fb.group({
      riceName: [null, [Validators.required]],
      pricePerKg: [null, [Validators.required]],
      quantityAvailable: [null, [Validators.required]],
      image: [null]
    });

  }

  onFileSelected(event: any): void {

    const file = event.target.files[0];

    if (file) {

      const reader = new FileReader();

      reader.onload = () => {

        this.imagePreview = reader.result;

        this.riceForm.patchValue({
          image: reader.result
        });

      };

      reader.readAsDataURL(file);
    }
  }

  submitForm(): void {

    if (this.riceForm.invalid) {
      this.message.error('Please fill all required fields');
      return;
    }

    const riceData = {
      ...this.riceForm.value,

      // temporary owner id
      // later get from JWT/session
      ownerId: 1
    };

    this.riceService.addRice(riceData).subscribe({

      next: (res) => {

        console.log(res);

        this.message.success('Rice Added Successfully');

        this.riceForm.reset();

        this.imagePreview = null;
      },

      error: (error) => {

        console.error(error);

        this.message.error('Failed To Add Rice');
      }

    });

  }

}