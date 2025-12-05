import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface ContactMessage {
  name: string;
  email: string;
  message: string;
}

@Injectable({
  providedIn: 'root'
})
export class ContactService {

  private API_URL = 'http://localhost:3000/api/messages'; // ton backend

  constructor(private http: HttpClient) { }

  sendMessage(msg: ContactMessage): Observable<any> {
    return this.http.post(this.API_URL, msg);
  }
}
