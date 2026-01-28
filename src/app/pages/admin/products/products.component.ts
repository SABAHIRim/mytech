import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { ProductService } from '../../../services/product/product.service';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.css']
})
export class ProductsComponent implements OnInit {

  isSidePanelVisible: boolean = false;

  productObj: any = {
    productId: 0,
    productSku: '',
    productName: '',
    productPrice: 0,
    productShortName: '',
    productDescription: '',
    createdDate: new Date(),
    deliveryTimeSpan: '',
    categoryId: 0,
    productImageUrl: ''
  };

  categoryList: any[] = [];
  productsList: any[] = [];

  constructor(
    private http: HttpClient,
    private productSrv: ProductService
  ) {}

  ngOnInit(): void {
    this.getAllCategories();
  }

  getAllCategories(): void {
    this.http.get<any[]>('http://localhost:3000/Category').subscribe(res => {
      this.categoryList = res;
      this.getProducts();
    });
  }

  getProducts(): void {
    this.http.get<any[]>('http://localhost:3000/Product').subscribe(res => {
      this.productsList = res.map(product => {
        const category = this.categoryList.find(cat => cat.categoryId === product.categoryId);
        return {
          ...product,
          categoryName: category ? category.categoryName : 'Unknown'
        };
      });
    });
  }

  onSave(): void {
    this.productSrv.saveProduct(this.productObj).subscribe(() => {
      alert('✅ Produit créé');
      this.getProducts();
      this.closeSidePanel();
    });
  }

  onEdit(item: any): void {
    this.productObj = { ...item }; // clone pour éviter la référence directe
    this.openSidePanel();
  }

  onUpdate(): void {
    const id = this.productObj.id || this.productObj.productId;
    this.http.put(`http://localhost:3000/Product/${id}`, this.productObj).subscribe(() => {
      alert('✅ Produit mis à jour');
      this.getProducts();
      this.closeSidePanel();
    });
  }

  onDelete(product: any): void {
    const id = product.id || product.productId;
    if (confirm(`❗ Es-tu sûr de vouloir supprimer ${product.productName} ?`)) {
      this.http.delete(`http://localhost:3000/Product/${id}`).subscribe(() => {
        alert('🗑️ Produit supprimé');
        this.getProducts();
      });
    }
  }

  openSidePanel(): void {
    this.isSidePanelVisible = true;
  }

  closeSidePanel(): void {
    this.isSidePanelVisible = false;
    this.resetForm();
  }

  resetForm(): void {
    this.productObj = {
      productId: 0,
      productSku: '',
      productName: '',
      productPrice: 0,
      productShortName: '',
      productDescription: '',
      createdDate: new Date(),
      deliveryTimeSpan: '',
      categoryId: 0,
      productImageUrl: ''
    };
  }
}
