import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home';
import { AboutComponent } from './pages/about/about';
import { ProductsComponent } from './pages/products/products';
import { BlogComponent } from './pages/blog/blog';
import { ContactComponent } from './pages/contact/contact';
import { LoginComponent } from './pages/login/login';
import { SignupComponent } from './pages/signup/signup';
import { CartComponent } from './pages/cart/cart';
import { AdminDashboardComponent } from './admin/admin-dashboard.component';
import { AuthGuard } from './guards/auth-guard'; // assure-toi que le guard est exporté

export const routes: Routes = [
  // Pages publiques
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent },
  { path: 'about', component: AboutComponent },
  { path: 'products', component: ProductsComponent },
  { path: 'blog', component: BlogComponent },
  { path: 'contact', component: ContactComponent },
  { path: 'login', component: LoginComponent },
  { path: 'signup', component: SignupComponent },
  { path: 'cart', component: CartComponent },

  // Dashboard admin (protégé)
  { 
    path: 'admin', 
    component: AdminDashboardComponent,
    canActivate: [AuthGuard],
    data: { role: 'admin' }  // accessible uniquement aux admins
  },

  // Dashboard user (protégé)
  

  // Fallback pour toutes les routes inconnues
  { path: '**', redirectTo: 'home', pathMatch: 'full' }
];
