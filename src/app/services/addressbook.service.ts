import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AddressbookService {
  private baseUrl = 'http://localhost:8080/api';

  constructor(private http: HttpClient) { }

  register(user: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/register`, user, { responseType: 'text' });
  }

  // login(credentials: any): Observable<any> {
  //   console.log("angular login")
  //   return this.http.post(`${this.baseUrl}/login`, credentials);
  // }
  login(obj: any): Observable<any> {
    console.log("angular login")
    return this.http.post(`${this.baseUrl}/login`, obj);
  }
  

  // getAddresses(): Observable<any> {
  //   return this.http.get(`${this.baseUrl}/get`);
  // }
  getAddresses(): Observable<any> {
    const token = localStorage.getItem('token');  // or wherever you store the token
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);

    return this.http.get('http://localhost:8080/api/get', { headers });
  }

  addAddress(address: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/addAddress`, address, { responseType: 'text' });
  }

  updateAddress(address: any): Observable<any> {
    return this.http.put(`${this.baseUrl}/updateAddress`, address, { responseType: 'text' });
  }

  deleteAddress(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/delete/${id}`, { responseType: 'text' });
  }

  logout() {
    return this.http.get('http://localhost:8080/api/logout', { responseType: 'text' });
  }

  searchAddresses(term: string) {
    return this.http.get<any[]>(`http://localhost:8080/api/search/${term}`);
  }

}
