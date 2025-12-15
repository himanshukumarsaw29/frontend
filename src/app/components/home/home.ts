// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-home',
//   imports: [],
//   templateUrl: './home.html',
//   styleUrl: './home.css',
// })
// export class Home {

// }

// import { Component } from '@angular/core';
// import { RouterModule } from '@angular/router';
// import { CommonModule } from '@angular/common';

// @Component({
//   selector: 'app-home',
//   standalone: true,
//   imports: [RouterModule, CommonModule],
//   templateUrl: './home.html',
//   styleUrl: './home.css'
// })
// export class HomeComponent {
//   // We can add dynamic content here later if needed
// }



// import { Component, AfterViewInit, ElementRef, ViewChild } from '@angular/core';
// import { RouterModule } from '@angular/router';
// import { CommonModule } from '@angular/common';

// // Tell TypeScript that 'bootstrap' exists globally
// declare var bootstrap: any;

// @Component({
//   selector: 'app-home',
//   standalone: true,
//   imports: [RouterModule, CommonModule],
//   templateUrl: './home.html',
//   styleUrl: './home.css'
// })
// export class HomeComponent implements AfterViewInit {
  
//   // Access the carousel element from HTML
//   @ViewChild('myCarousel') carouselRef!: ElementRef;
  
//   private carouselInstance: any;
//   isPaused = false;

//   ngAfterViewInit() {
//     // Initialize the Bootstrap Carousel manually to ensure we can control it
//     const element = this.carouselRef.nativeElement;
//     this.carouselInstance = new bootstrap.Carousel(element, {
//       interval: 3000, // 3 Seconds auto-slide
//       ride: 'carousel'
//     });
//   }

//   toggleCarousel() {
//     if (this.isPaused) {
//       this.carouselInstance.cycle(); // Resume sliding
//       this.isPaused = false;
//     } else {
//       this.carouselInstance.pause(); // Stop sliding
//       this.isPaused = true;
//     }
//   }
// }


import { Component, AfterViewInit, ElementRef, ViewChild } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

// Declare bootstrap variable so TypeScript doesn't complain
declare var bootstrap: any;

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterModule, CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class HomeComponent implements AfterViewInit {
  
  @ViewChild('myCarousel') carouselRef!: ElementRef;
  private carouselInstance: any;
  
  // Track state: False means it is currently playing
  isPaused = false;

  ngAfterViewInit() {
    const element = this.carouselRef.nativeElement;
    this.carouselInstance = new bootstrap.Carousel(element, {
      interval: 3000, // Slides every 3 seconds
      ride: 'carousel'
    });
  }

  toggleCarousel() {
    if (this.isPaused) {
      // It was paused, so we PLAY it now
      this.carouselInstance.cycle();
      this.isPaused = false;
    } else {
      // It was playing, so we PAUSE it now
      this.carouselInstance.pause();
      this.isPaused = true;
    }
  }
}