import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private apiUrl = 'http://localhost:3000/api/products';

  constructor(private http: HttpClient) {}

  getProducts(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  getProduct(id: number): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/${id}`);
  }

  deleteProduct(id: number): Observable<any> {
    const token = localStorage.getItem('token'); // récupérer le token
    const headers = {
      Authorization: `Bearer ${token}`
    };

    return this.http.delete(`${this.apiUrl}/${id}`, {headers});
  }

  addProduct(product: any): Observable<any> {
    const token = localStorage.getItem('token'); // récupérer le token
    const headers = {
      Authorization: `Bearer ${token}`
    };
    return this.http.post(this.apiUrl, product, {headers});
  }

  updateProduct(id: number, product: any): Observable<any> {
    const token = localStorage.getItem('token'); // récupérer le token
    const headers = {
      Authorization: `Bearer ${token}`
    };
    return this.http.put(`${this.apiUrl}/${id}`, product, {headers});
  }
}
