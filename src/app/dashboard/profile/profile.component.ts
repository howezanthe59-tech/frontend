import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent implements OnInit {
  profile: any = null;
  loading = true;
  editMode = false;
  fullName = '';
  saved = false;

  constructor(private http: HttpClient, private authService: AuthService) {}

  ngOnInit(): void {
    this.http.get(`${environment.apiUrl}/users/profile`).subscribe({
      next: (data: any) => { this.profile = data; this.fullName = data.full_name; this.loading = false; },
      error: () => { this.loading = false; }
    });
  }

  save(): void {
    this.http.put(`${environment.apiUrl}/users/profile`, { full_name: this.fullName }).subscribe({
      next: () => { this.profile.full_name = this.fullName; this.editMode = false; this.saved = true; setTimeout(() => this.saved = false, 3000); }
    });
  }
}
