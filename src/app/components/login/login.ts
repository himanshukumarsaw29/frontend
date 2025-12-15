// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-login',
//   imports: [],
//   templateUrl: './login.html',
//   styleUrl: './login.css',
// })
// export class Login {

// }


import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms'; // REQUIRED for [(ngModel)]
import { Router, RouterModule } from '@angular/router'; // REQUIRED for routing
import { AuthService } from '../../services/auth';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterModule, CommonModule], // <--- IMPORT HERE
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class LoginComponent {
  credentials = { username: '', password: '' };
  errorMessage = '';
  
  private authService = inject(AuthService);
  private router = inject(Router);

  onSubmit() {
    this.authService.login(this.credentials).subscribe({
      next: (res) => {
        console.log('Login successful', res);
        this.router.navigate(['/']);
      },
      error: (err) => {
        this.errorMessage = 'Invalid Credentials';
        console.error(err);
      }
    });
  }
}