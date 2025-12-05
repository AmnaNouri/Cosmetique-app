import { Component, OnInit } from '@angular/core';
import { CartService } from '../../core/services/cart';
import { Product } from '../../core/models/product.model';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css'],
  imports: [CommonModule,FormsModule,RouterModule],  
   standalone: true, 
})
export class CartComponent implements OnInit {
  cartItems: (Product & { quantity: number })[] = [];
  total = 0;

  constructor(private cartService: CartService) {}

 ngOnInit(): void {
    this.cartItems = this.cartService.getCart();
    this.updateTotal();
  }

  updateTotal() {
    this.total = this.cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  }

  removeItem(item: Product) {
    this.cartService.removeFromCart(item);
    this.cartItems = this.cartService.getCart();
    this.updateTotal();
  }

  today = new Date();
  printReceipt() {
    const receiptContent = document.getElementById('receipt')?.innerHTML;
    if (!receiptContent) return;

    const printWindow = window.open('', '_blank', 'width=800,height=600');
    printWindow!.document.write(`
      <html>
        <head>
          <title>Reçu</title>
          <style>
            body { font-family: Arial, sans-serif; padding: 20px; }
            h2 { text-align: center; color: #c94c4c; }
            ul { padding-left: 20px; }
            li { margin-bottom: 6px; }
            h3 { margin-top: 20px; color: #444; }
          </style>
        </head>
        <body>${receiptContent}</body>
      </html>
    `);

    printWindow!.document.close();
    printWindow!.print();
  }

}
