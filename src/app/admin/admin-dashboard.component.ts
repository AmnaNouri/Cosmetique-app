// src/app/admin/admin-dashboard.component.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common'; // pour *ngIf et *ngFor
import { FormsModule } from '@angular/forms';   // pour [(ngModel)]
import { ProductService } from '../core/services/product';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true, // important !
  imports: [CommonModule, FormsModule], // <- ajoute ces modules
  templateUrl: './admin-dashboard.component.html',
  styleUrls: ['./admin-dashboard.component.css'],
})
export class AdminDashboardComponent implements OnInit {
  products: any[] = [];
  editingProduct: any = null;

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts() {
    this.productService.getProducts().subscribe((data: any[]) => {
      this.products = data;
    });
  }

  deleteProduct(id: number) {
    if (confirm('Voulez-vous vraiment supprimer ce produit ?')) {
      this.productService.deleteProduct(id).subscribe(() => this.loadProducts());
    }
  }

  editProduct(product: any) {
    this.editingProduct = { ...product };
  }

  saveProduct() {
    if (this.editingProduct.id) {
      this.productService.updateProduct(this.editingProduct.id, this.editingProduct)
        .subscribe(() => {
          this.loadProducts();
          this.editingProduct = null;
        });
    } else {
      this.productService.addProduct(this.editingProduct).subscribe(() => {
        this.loadProducts();
        this.editingProduct = null;
      });
    }
  }

  cancelEdit() {
    this.editingProduct = null;
  }

  addProduct() {
    this.editingProduct = { name: '', price: 0, category: '', description: '' };
  }
}
