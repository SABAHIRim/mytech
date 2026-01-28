import { Component, OnInit } from '@angular/core';
import { ProductService } from '../../../../services/product/product.service';
import { CommonModule } from '@angular/common';
import { Router, RouterLink, RouterModule } from '@angular/router';

@Component({
  selector: 'app-landing',
  imports: [CommonModule, RouterModule, ],
  templateUrl: './landing.component.html',
  styleUrl: './landing.component.css'
})

export class LandingComponent implements OnInit {
  categoryList: any[] = [];
  parentCategories: any[] = [];
  productList: any[] = [];

  visibleProducts: any[] = [];
  itemsPerPage = 5
  currentIndex = 0;

  constructor(private prodSrv: ProductService, private router: Router) {}

  ngOnInit(): void {
    this.getAllProducts();
    this.getAllCategories();
  }

  navigateToProducts(categoryId: number) {
    this.router.navigate(['/products', categoryId]);
  }

  getAllProducts() {
    this.prodSrv.getProducts().subscribe((res: any) => {
      this.productList = res;
      this.updateVisibleProducts();
    });
  }

  updateVisibleProducts() {
    this.visibleProducts = this.productList.slice(this.currentIndex, this.currentIndex + this.itemsPerPage);
  }

  scrollright() {
    if (this.currentIndex + this.itemsPerPage < this.productList.length) {
      this.currentIndex += this.itemsPerPage;
      this.updateVisibleProducts();
    }
  }

  scrollleft() {
    if (this.currentIndex - this.itemsPerPage >= 0) {
      this.currentIndex -= this.itemsPerPage;
      this.updateVisibleProducts();
    }
  }

  getAllCategories() {
    this.prodSrv.getCategory().subscribe((res: any) => {
      this.categoryList = res;
      this.parentCategories = this.categoryList.filter(cat => cat.parentCategoryId === 0);
      this.childCategories = {};

      this.categoryList.forEach(cat => {
        if (cat.parentCategoryId !== 0) {
          if (!this.childCategories[cat.parentCategoryId]) {
            this.childCategories[cat.parentCategoryId] = [];
          }
          this.childCategories[cat.parentCategoryId].push(cat);
        }
      });
    });
  }

  childCategories: { [key: number]: any[] } = {};
}





