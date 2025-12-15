// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-register',
//   imports: [],
//   templateUrl: './register.html',
//   styleUrl: './register.css',
// })
// export class Register {

// }

// import { Component, inject } from '@angular/core';
// import { FormsModule } from '@angular/forms';
// import { Router, RouterModule } from '@angular/router';
// import { AuthService } from '../../services/auth';

// @Component({
//   selector: 'app-register',
//   standalone: true,
//   imports: [FormsModule, RouterModule],
//   templateUrl: './register.html',
//   styleUrl: './register.css'
// })
// export class RegisterComponent {
//   user = {
//     name: '',
//     username: '', 
//     emailId: '',  
//     mobileNumber: '',
//     password: '',
//     role: 'ROLE_USER'
//   };

//   private authService = inject(AuthService);
//   private router = inject(Router);

//   onSubmit() {
//     this.user.emailId = this.user.username; // Sync email fields
    
//     this.authService.register(this.user).subscribe({
//       next: (res) => {
//         alert('Registration Successful! Logging you in...');
//         this.router.navigate(['/search']);
//       },
//       error: (err) => console.error(err)
//     });
//   }
// }

// import { Component, inject } from '@angular/core';
// import { FormsModule } from '@angular/forms';
// import { Router, RouterModule } from '@angular/router';
// import { AuthService } from '../../services/auth';
// import { CommonModule } from '@angular/common';

// @Component({
//   selector: 'app-register',
//   standalone: true,
//   imports: [FormsModule, RouterModule, CommonModule],
//   templateUrl: './register.html',
//   styleUrl: './register.css'
// })
// export class RegisterComponent {
//   // 1. Define the model exactly as the Backend expects it
//   user = {
//     name: '',
//     email: '',    // Changed from 'username' to 'email' to match your JSON
//     password: '',
//     role: 'ROLE_USER' // Default role
//   };

//   errorMessage = '';
//   isLoading = false;

//   private authService = inject(AuthService);
//   private router = inject(Router);

//   onSubmit() {
//     this.isLoading = true;
//     this.errorMessage = '';

//     // 2. Call the service
//     this.authService.register(this.user).subscribe({
//       next: (res) => {
//         console.log('Registration success', res);
//         // The backend now sets the cookie automatically upon registration (if you implemented that step)
//         // So we can redirect directly to search
//         alert('Registration Successful! Welcome aboard.');
//         this.router.navigate(['/search']);
//       },
//       error: (err) => {
//         console.error(err);
//         this.errorMessage = err.error?.message || 'Registration failed. Try again.';
//         this.isLoading = false;
//       }
//     });
//   }
// }




import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, RouterModule, CommonModule],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class RegisterComponent {
  // Model matches your JSON request body exactly
  user = {
    name: '',       // Corresponds to "name" (Username)
    fullname: '',   // Corresponds to "fullname"
    email: '',      // Corresponds to "email"
    password: '',   // Corresponds to "password"
    role: 'ROLE_USER' // Default role
  };

  errorMessage = '';
  isLoading = false;

  private authService = inject(AuthService);
  private router = inject(Router);

  onSubmit() {
    this.isLoading = true;
    this.errorMessage = '';

    this.authService.register(this.user).subscribe({
      next: (res) => {
        alert('Registration Successful! Please Login.');
        this.router.navigate(['/login']);
      },
      error: (err) => {
        console.error(err);
        // Safely access error message
        this.errorMessage = err.error?.message || 'Registration failed. Try again.';
        this.isLoading = false;
      }
    });
  }
}