// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-flight-search',
//   imports: [],
//   templateUrl: './flight-search.html',
//   styleUrl: './flight-search.css',
// })
// export class FlightSearch {

// }

// import { Component, OnInit, inject } from '@angular/core';
// import { FlightService } from '../../services/flight';
// import { CommonModule } from '@angular/common'; // Required for JSON pipe if used

// @Component({
//   selector: 'app-flight-search',
//   standalone: true,
//   imports: [CommonModule],
//   templateUrl: './flight-search.html',
//   styleUrl: './flight-search.css'
// })
// export class FlightSearchComponent implements OnInit {
//   flights: any[] = [];
//   private flightService = inject(FlightService);

//   ngOnInit(): void {
//     this.loadAllFlights();
//   }

//   loadAllFlights() {
//     this.flightService.getAllFlights().subscribe({
//       next: (data) => {
//         this.flights = data;
//       },
//       error: (err) => {
//         console.error('Error fetching flights', err);
//         alert('Please login to view flights');
//       }
//     });
//   }
// }


// import { Component, OnInit, inject } from '@angular/core';
// import { FlightService } from '../../services/flight';
// import { CommonModule } from '@angular/common';
// import { FormsModule } from '@angular/forms';

// @Component({
//   selector: 'app-flight-search',
//   standalone: true,
//   imports: [CommonModule, FormsModule],
//   templateUrl: './flight-search.html',
//   styleUrl: './flight-search.css'
// })
// export class FlightSearchComponent implements OnInit {
//   // Data containers
//   allFlights: any[] = [];      // Raw data from API
//   filteredFlights: any[] = []; // Data shown on UI

//   // Search Form Model (Top Bar)
//   searchParams = {
//     from: '',
//     to: '',
//     date: ''
//   };

//   // Sidebar Filter Model
//   maxPrice: number = 10000; // Default max price for slider
//   selectedPrice: number = 10000;
//   minSeats: number = 1;

//   isLoading = false;
//   private flightService = inject(FlightService);

//   ngOnInit(): void {
//     // 1. Load ALL flights by default on page load
//     this.loadAllFlights();
//   }

//   loadAllFlights() {
//     this.isLoading = true;
//     this.flightService.getAllFlights().subscribe({
//       next: (data) => {
//         this.allFlights = data;
//         this.filteredFlights = data; // Show everything initially
//         this.isLoading = false;
//       },
//       error: (err) => {
//         console.error('Error fetching flights', err);
//         this.isLoading = false;
//       }
//     });
//   }

//   // 2. Called when user clicks "SEARCH BUSES/FLIGHTS" (Red Bar)
//   onSearch() {
//     this.isLoading = true;
//     this.flightService.searchFlights(
//       this.searchParams.from, 
//       this.searchParams.to, 
//       this.searchParams.date
//     ).subscribe({
//       next: (data) => {
//         this.allFlights = data;
//         this.applySideFilters(); // Re-apply side filters to new results
//         this.isLoading = false;
//       },
//       error: (err) => {
//         console.error('Search failed', err);
//         this.isLoading = false;
//       }
//     });
//   }

//   // 3. Called when user moves the Price Slider or changes Seats input
//   applySideFilters() {
//     this.filteredFlights = this.allFlights.filter(flight => {
//       const matchesPrice = flight.price <= this.selectedPrice;
//       const matchesSeats = flight.availableSeats >= this.minSeats;
//       return matchesPrice && matchesSeats;
//     });
//   }
// }



import { Component, OnInit, inject } from '@angular/core';
import { FlightService } from '../../services/flight';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-flight-search',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './flight-search.html',
  styleUrl: './flight-search.css'
})
export class FlightSearchComponent implements OnInit {
  
  // ... keep existing variables (allFlights, filteredFlights, etc.) ...
  allFlights: any[] = [];
  filteredFlights: any[] = [];
  isLoading = false;
  
  // Sidebar Filter Defaults
  maxPrice: number = 10000; 
  selectedPrice: number = 10000;
  minSeats: number = 1;

  searchParams = {
    from: '', // Will hold the Airport Code (e.g., "DEL")
    to: '',
    date: ''
  };

  // 1. DEFINE THE AIRPORT LIST
  airports = [
    { code: 'DEL', city: 'New Delhi', name: 'Indira Gandhi International Airport' },
    { code: 'BOM', city: 'Mumbai', name: 'Chhatrapati Shivaji Maharaj International Airport' },
    { code: 'BLR', city: 'Bengaluru', name: 'Kempegowda International Airport' },
    { code: 'HYD', city: 'Hyderabad', name: 'Rajiv Gandhi International Airport' },
    { code: 'MAA', city: 'Chennai', name: 'Chennai International Airport' },
    { code: 'CCU', city: 'Kolkata', name: 'Netaji Subhash Chandra Bose International Airport' },
    { code: 'AMD', city: 'Ahmedabad', name: 'Sardar Vallabhbhai Patel International Airport' },
    { code: 'PNQ', city: 'Pune', name: 'Pune Airport' },
    { code: 'GOI', city: 'Goa', name: 'Dabolim Airport' },
    { code: 'COK', city: 'Kochi', name: 'Cochin International Airport' },
    { code: 'JAI', city: 'Jaipur', name: 'Jaipur International Airport' },
    { code: 'LKO', city: 'Lucknow', name: 'Chaudhary Charan Singh International Airport' },
    { code: 'TRV', city: 'Thiruvananthapuram', name: 'Trivandrum International Airport' },
    { code: 'GAU', city: 'Guwahati', name: 'Lokpriya Gopinath Bordoloi International Airport' },
    { code: 'BBI', city: 'Bhubaneswar', name: 'Biju Patnaik International Airport' }
  ];

  private flightService = inject(FlightService);

  ngOnInit(): void {
    this.loadAllFlights();
  }

  // ... keep loadAllFlights, onSearch, applySideFilters ...
  loadAllFlights() {
      // (Same as before)
      this.isLoading = true;
      this.flightService.getAllFlights().subscribe({
        next: (data) => {
          this.allFlights = data;
          this.filteredFlights = data;
          this.isLoading = false;
        },
        error: (err) => { this.isLoading = false; }
      });
  }

  onSearch() {
      // (Same as before)
      this.isLoading = true;
      this.flightService.searchFlights(
        this.searchParams.from, 
        this.searchParams.to, 
        this.searchParams.date
      ).subscribe({
        next: (data) => {
          this.allFlights = data;
          this.applySideFilters();
          this.isLoading = false;
        },
        error: (err) => { this.isLoading = false; }
      });
  }

  applySideFilters() {
     // (Same as before)
     this.filteredFlights = this.allFlights.filter(flight => {
        const matchesPrice = flight.price <= this.selectedPrice;
        const matchesSeats = flight.availableSeats >= this.minSeats;
        return matchesPrice && matchesSeats;
      });
  }
}