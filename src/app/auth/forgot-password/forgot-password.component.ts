import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-forgot-password',
  templateUrl: './forgot-password.component.html',
  styleUrls: ['./forgot-password.component.css']
})
export class ForgotPasswordComponent {
  forgotForm: FormGroup;
  loading    = false;
  submitted  = false;
  error      = '';
  submittedEmail = '';

  constructor(private fb: FormBuilder, private http: HttpClient) {
    this.forgotForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]]
    });
  }

  onSubmit(): void {
    if (this.forgotForm.invalid) {
      this.forgotForm.markAllAsTouched();
      return;
    }

    this.loading = true;
    this.error   = '';
    const email  = this.forgotForm.value.email;

    this.http.post(`${environment.apiUrl}/auth/forgot-password`, { email }).subscribe({
      next: () => {
        this.loading        = false;
        this.submitted      = true;
        this.submittedEmail = email;
      },
      error: (err) => {
        this.loading = false;
        // Only show an error for real server failures (5xx)
        // 4xx still show success to avoid email enumeration
        if (err.status >= 500) {
          this.error = 'Something went wrong. Please try again in a moment.';
        } else {
          this.submitted      = true;
          this.submittedEmail = email;
        }
      }
    });
  }

  resetForm(): void {
    this.submitted  = false;
    this.error      = '';
    this.submittedEmail = '';
    this.forgotForm.reset();
  }
}
