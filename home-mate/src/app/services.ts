import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ApiResponse, Service } from './models/service.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Services {
   //  MOCK API (now)  
   private url = 'assets/api/service.json'; 

  //  REAL API (later)
  // private realApiUrl = 'http://localhost:8080/api/services';

  constructor(private http: HttpClient) {}

  getServices(): Observable<ApiResponse<Service[]>> {
    return this.http.get<ApiResponse<Service[]>>(this.url);

    // Later JUST replace URL
    // return this.http.get<ApiResponse<Service[]>>(this.realApiUrl);
  }
  
}
