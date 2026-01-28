import { Component, OnInit } from '@angular/core';
import { ProductService } from '../../../../services/product/product.service';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { forkJoin } from 'rxjs';
import { map } from 'rxjs/operators';

@Component({
  selector: 'app-header',
  imports: [CommonModule, RouterLink],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class  HeaderComponent implements OnInit{
    logoUrl: string = '';
    cartTotal: number = 0;


  categoryList: any[] = [];
  parentCategories: any[] = [];
  productList: any[]=[];
  childCategories: { [key: number]: any[] } = {};
   cartItems: any[] = [];
  cartCount: number = 0;
  userId: number = 1; // temporaire ; à rendre dynamique plus tard


  constructor(private prodSrv:ProductService, private router:Router){


  }
  

  ngOnInit(): void {
    this.getAllProducts();
      this.getAllCategories();
      this.loadCartItems();
          this.loadLogo();


    
  }



  loadLogo() {
    this.prodSrv.getLogo().subscribe((logos) => {
      const logo = logos.find(l => l.name === 'SiteLogo');
      if (logo) {
        this.logoUrl = logo.url;
      }
    });
  }
  

  
  loadCartItems() {
    this.prodSrv.getCartByUser(this.userId).subscribe(cart => {
      const productObservables = cart.map(item =>
        this.prodSrv.getProduct().pipe(
          map(products => {
            const product = products.find(p => p.productId === item.productId);
            return {
              ...item,
              productDetails: product
            };
          })
        )
      );

      forkJoin(productObservables).subscribe((results: any[]) => {
      this.cartItems = results;
      this.cartCount = results.reduce((acc, item) => acc + item.quantity, 0);
      this.cartTotal = results.reduce((acc, item) => {
        const price = item.productDetails?.productPrice || 0;
        return acc + (price * item.quantity);
      }, 0);
    });
  });


  }

  removeItem(cartId: number) {
    this.prodSrv.deleteCartItem(cartId).subscribe(() => {
      this.loadCartItems(); // Refresh cart after deletion
    });
  }


  navigateToProducts(categoryId: number) {
  this.router.navigate(['/products', categoryId]);
}


showAllProducts() {
  this.router.navigate(['/products', 'all']);
}


  getAllProducts(){
    this.prodSrv.getProducts().subscribe((res:any)=>{
      this.productList = res;
    })
  }

  getAllCategories() {
  this.prodSrv.getCategory().subscribe((res: any) => {
      console.log('Catégories reçues:', res);
    this.categoryList = res;
    this.parentCategories = this.categoryList.filter(cat => cat.parentCategoryId === 0);

    // Grouper les enfants par parent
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

;
}




