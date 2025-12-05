import { Injectable } from '@angular/core';
import { Product } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class CartService {
  private cart: (Product & { quantity: number })[] = [];

  addToCart(product: Product) {
    const existing = this.cart.find(item => item.id === product.id);
    if (existing) {
      existing.quantity += 1;
    } else {
      this.cart.push({ ...product, quantity: 1 });
    }
    console.log("ADD CART",this.cart);
  }

  getCart() {
    console.log("GET CART",this.cart);
    return this.cart;
  }

  removeFromCart(product: Product) {
    this.cart = this.cart.filter(item => item.id !== product.id);
  }

  clearCart() {
    this.cart = [];
  }
}
