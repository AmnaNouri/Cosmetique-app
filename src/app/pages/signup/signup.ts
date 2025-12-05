import { Component } from '@angular/core';
import { AuthService } from '../../core/services/auth';
import { Router, RouterModule } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, RouterModule],
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.css']
})
export class SignupComponent {
  user = {
    username: '',  // <-- changer name en username
    email: '',
    password: ''
  };

  constructor(private authService: AuthService, private router: Router) {}

  signup() {
    if (this.user.username && this.user.email && this.user.password) {  // <-- username ici aussi
      this.authService.register(this.user.username, this.user.email, this.user.password)
        .subscribe({
          next: () => this.router.navigate(['/login']),
          error: (err: any) => console.error(err)
        });
    } else {
      console.log('Champs manquants');
    }

    console.log('signup appelé', this.user);
  }
}
