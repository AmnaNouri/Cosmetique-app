import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  logout(): void {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  this.currentUserSubject.next(null);
  this.router.navigate(['/login']);
}

getCurrentUser(): Observable<any> {
  const token = this.getToken();
  const headers = { Authorization: `Bearer ${token}` };
  return this.http.get(`${this.apiUrl}/me`, { headers });
}



  private apiUrl = 'http://127.0.0.1:3000/api/auth';
  private currentUserSubject = new BehaviorSubject<any>(null);
  public currentUser$ = this.currentUserSubject.asObservable();

  constructor(
    private http: HttpClient,
    private router: Router
  ) {
    // Charger l'utilisateur depuis localStorage au démarrage
    const user = localStorage.getItem('user');
    if (user) {
      this.currentUserSubject.next(JSON.parse(user));
    }
  }

  // Vérifier si l'utilisateur est connecté
  isLoggedIn(): boolean {
    return !!localStorage.getItem('token');
  }

  // Récupérer le token
  getToken(): string | null {
    return localStorage.getItem('token');
  }

  // Récupérer l'utilisateur actuel
  getUser(): any {
    return this.currentUserSubject.value;
  }

  

  // REGISTER
register(username: string, email: string, password: string): Observable<any> {
  return this.http.post(`${this.apiUrl}/signup`, { username, email, password, role: 'user' });
}

// LOGIN
login(username: string, password: string): Observable<any> {
  return this.http.post(`${this.apiUrl}/login`, { username, password }).pipe(
    tap((response: any) => {
      localStorage.setItem('token', response.token);
      localStorage.setItem('user', JSON.stringify(response.user));
      this.currentUserSubject.next(response.user);
    })
  );
}}