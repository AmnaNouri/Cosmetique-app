import { Component, OnInit } from '@angular/core';
import { Product } from '../../core/models/product.model';
import { ProductService } from '../../core/services/product';
import { CartService } from '../../core/services/cart';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../core/services/auth';

@Component({
  selector: 'app-products',
  standalone: true,
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.css'],
  imports: [CommonModule, RouterModule, FormsModule, ReactiveFormsModule],

})
export class ProductsComponent implements OnInit {
  
  products: Product[] = [];
  filteredProducts: Product[] = [];
  categories: string[] = ['soin du visage', 'cheveux', 'corps'];

  constructor(
    private authService: AuthService,
    private cartService: CartService,
    private router: Router,
    private productService: ProductService ) 
  {}

  ngOnInit(): void {
    this.productService.getProducts().subscribe((data) => {
      this.products = data;
      this.filteredProducts = data;
    });
  }

  filterCategory(category: string) {
    if (category === 'All') {
      this.filteredProducts = this.products;
    } else {
      this.filteredProducts = this.products.filter(p => p.category === category);
    }
  }

  addToCart(product: Product) {
     if (!this.authService.isLoggedIn()) {
      alert('Veuillez vous connecter pour ajouter des produits au panier.');
      this.router.navigate(['/login'], { queryParams: { returnUrl: this.router.url } });
      return;
    }

    this.cartService.addToCart(product);
    alert(`${product.name} ajouté au panier !`);
  }
  
}