// import { Injectable } from '@angular/core';

// @Injectable({
//   providedIn: 'root',
// })
// export class Flight {
  
// }


// import { Injectable, inject } from '@angular/core';
// import { HttpClient } from '@angular/common/http';
// import { Observable } from 'rxjs';

// @Injectable({
//   providedIn: 'root'
// })
// export class FlightService {
//   private apiUrl = 'http://localhost:6060/flight';
//   private http = inject(HttpClient);

//   getAllFlights(): Observable<any> {
//     return this.http.get(`${this.apiUrl}/all`);
//   }

//   searchFlights(query: string): Observable<any> {
//     return this.http.get(`${this.apiUrl}/search?query=${query}`);
//   }
// }



import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class FlightService {
  private apiUrl = 'http://localhost:6060/flight';
  private http = inject(HttpClient);

  // 1. Get All Flights (Default View)
  getAllFlights(): Observable<any> {
    return this.http.get(`${this.apiUrl}/all`);
  }

  // 2. Search Flights by Route (Top Bar)
  searchFlights(source: string, destination: string, date: string): Observable<any> {
    // Build Query Parameters: /search?source=DEL&destination=HYD&date=2025-01-01
    let params = new HttpParams();
    if (source) params = params.set('source', source);
    if (destination) params = params.set('destination', destination);
    if (date) params = params.set('date', date);

    return this.http.get(`${this.apiUrl}/search`, { params });
  }
}