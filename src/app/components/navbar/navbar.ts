// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-navbar',
//   imports: [],
//   templateUrl: './navbar.html',
//   styleUrl: './navbar.css',
// })
// export class Navbar {

// }


// import { Component, inject } from '@angular/core';
// import { RouterModule, Router } from '@angular/router';
// import { CommonModule } from '@angular/common';
// import { AuthService } from '../../services/auth';

// @Component({
//   selector: 'app-navbar',
//   standalone: true,
//   imports: [RouterModule, CommonModule],
//   templateUrl: './navbar.html',
//   styleUrl: './navbar.css'
// })
// export class NavbarComponent {
//   private router = inject(Router);
//   private authService = inject(AuthService);
//   logout() {
//     this.authService.logout().subscribe({
//       next: () => {
//         console.log('Logout successful');
//         // Redirect AFTER the server tells us the cookie is killed
//         this.router.navigate(['/login']);
//       },
//       error: (err) => {
//         console.error('Logout failed', err);
//         // Even if it fails (e.g., server down), force redirect on UI side
//         this.router.navigate(['/login']);
//       }
//     });
//   }
// }



import { Component, inject, OnInit } from '@angular/core'; // Add OnInit
import { RouterModule, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterModule, CommonModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class NavbarComponent implements OnInit {
  private router = inject(Router);
  private authService = inject(AuthService);
  
  // Variable to track state in HTML
  isLoggedIn = false;

  ngOnInit() {
    // Subscribe to the global auth state
    this.authService.isLoggedIn$.subscribe(status => {
      this.isLoggedIn = status;
    });
  }

  logout() {
    this.authService.logout().subscribe({
      next: () => {
        this.router.navigate(['/login']);
      }
    });
  }
}