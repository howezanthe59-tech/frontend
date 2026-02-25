import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css'],
})
export class ContactComponent {
  contactForm: FormGroup;
  loading = false;
  submitted = false;
  error = '';

  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
  ) {
    this.contactForm = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      subject: ['', Validators.required],
      message: ['', Validators.required],
    });
  }

  onSubmit(): void {
    console.log('1. Submit clicked');
    console.log('2. Form valid:', this.contactForm.valid);
    console.log('3. Form values:', this.contactForm.value);

    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      console.log('4. Form is INVALID - stopping here');
      return;
    }

    this.loading = true;
    this.error = '';
    console.log('5. Making HTTP request...');

    this.http
      .post('http://localhost:3000/api/contact', this.contactForm.value)
      .subscribe({
        next: (res) => {
          console.log('6. SUCCESS:', res);
          this.loading = false;
          this.submitted = true;
        },
        error: (err) => {
          console.log('6. ERROR:', err);
          this.loading = false;
          this.error = 'Something went wrong. Please try again.';
        },
      });
  }
}
