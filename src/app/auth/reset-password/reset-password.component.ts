import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, AbstractControl } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-reset-password',
  templateUrl: './reset-password.component.html',
  styleUrls: ['./reset-password.component.css']
})
export class ResetPasswordComponent implements OnInit {
  resetForm: FormGroup;
  loading      = false;
  validating   = true;   // true while we check the token on page load
  tokenValid   = false;
  success      = false;
  error        = '';
  showPassword = false;
  showConfirm  = false;

  private token = '';
  private email = '';

  constructor(
    private fb:    FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private http:  HttpClient
  ) {
    this.resetForm = this.fb.group({
      newPassword:     ['', [
        Validators.required,
        Validators.minLength(8),
        Validators.pattern(/^(?=.*[A-Z])(?=.*[0-9]).+$/)
      ]],
      confirmPassword: ['', Validators.required]
    }, { validators: this.passwordMatchValidator });
  }

  ngOnInit(): void {
    // Read token and email from URL query params
    this.route.queryParams.subscribe(params => {
      this.token = params['token'] || '';
      this.email = params['email'] || '';

      if (!this.token || !this.email) {
        this.validating = false;
        this.tokenValid = false;
        return;
      }

      this.verifyToken();
    });
  }

  /** Call the backend to verify the token before showing the form */
  private verifyToken(): void {
    const url = `${environment.apiUrl}/auth/verify-reset-token?token=${this.token}&email=${encodeURIComponent(this.email)}`;

    this.http.get<{ valid: boolean; message?: string }>(url).subscribe({
      next: (res) => {
        this.validating = false;
        this.tokenValid = res.valid;
      },
      error: () => {
        this.validating = false;
        this.tokenValid = false;
      }
    });
  }

  /** Custom validator: newPassword must equal confirmPassword */
  private passwordMatchValidator(form: AbstractControl) {
    const pw      = form.get('newPassword')?.value;
    const confirm = form.get('confirmPassword')?.value;
    return pw === confirm ? null : { passwordMismatch: true };
  }

  onSubmit(): void {
    if (this.resetForm.invalid) {
      this.resetForm.markAllAsTouched();
      return;
    }

    this.loading = true;
    this.error   = '';

    const payload = {
      token:       this.token,
      email:       this.email,
      newPassword: this.resetForm.value.newPassword
    };

    this.http.post(`${environment.apiUrl}/auth/reset-password`, payload).subscribe({
      next: () => {
        this.loading = false;
        this.success = true;
        // Auto-redirect to login after 3 seconds
        setTimeout(() => this.router.navigate(['/auth/login']), 3000);
      },
      error: (err) => {
        this.loading = false;
        this.error = err.error?.message || 'Failed to reset password. Please try again.';
      }
    });
  }

  /** Returns CSS class for the password strength bar */
  getPasswordStrength(): string {
    const pw = this.resetForm.get('newPassword')?.value || '';
    if (pw.length < 6) return 'weak';
    const hasUpper  = /[A-Z]/.test(pw);
    const hasNumber = /[0-9]/.test(pw);
    const hasSymbol = /[^A-Za-z0-9]/.test(pw);
    const score     = [pw.length >= 8, hasUpper, hasNumber, hasSymbol].filter(Boolean).length;
    if (score <= 1) return 'weak';
    if (score === 2) return 'fair';
    if (score === 3) return 'good';
    return 'strong';
  }

  getPasswordStrengthLabel(): string {
    const labels: Record<string, string> = {
      weak:   '🔴 Weak',
      fair:   '🟡 Fair',
      good:   '🟢 Good',
      strong: '🟢 Strong'
    };
    return labels[this.getPasswordStrength()] || '';
  }
}
