

import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router, RouterLink , RouterModule

 } from '@angular/router';
import { ProductService } from '../../../../services/product/product.service';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-category-products',
  templateUrl: './category-products.component.html',
  imports: [CommonModule,     RouterModule, // ✅ AJOUT ICI


  ],
  styleUrls: ['./category-products.component.css']
})
export class CategoryProductsComponent implements OnInit {
  products: any[] = [];
  parentCategoryId!: number;
  allProducts: any[] = [];
  allCategories: any[] = [];

  constructor(
    private route: ActivatedRoute,
    private prodSrv:ProductService, private router:Router
  ) {}

  loadProductsByCategory(categoryId: number): void {
  this.prodSrv.getProduct().subscribe((products: any[]) => {
    this.products = products.filter(p => p.categoryId === categoryId);
  });
}

 ngOnInit(): void {
  this.route.paramMap.subscribe(params => {
    const idParam = params.get('id');
    if (idParam === 'all') {
      this.loadAllProducts(); // 🔥 charger tous les produits
    } else if (idParam) {
      const categoryId = Number(idParam);
      this.loadProductsByCategory(categoryId); // 🔥 charger produits d'une catégorie spécifique
    }
  });

  this.getAllCategories(); // pour le menu
}
loadAllProducts(): void {
  this.prodSrv.getProduct().subscribe((products: any[]) => {
    this.products = products;
  });
}







  loadProductsByParentCategory(parentId: number): void {
    // Charger toutes les catégories
    this.prodSrv.getCategor().subscribe((categories: any[]) => {
      this.allCategories = categories;

      // Récupérer les ID des sous-catégories de ce parent
      const childCategoryIds = categories
        .filter(cat => cat.parentCategoryId === parentId)
        .map(cat => cat.categoryId);

      // Ajouter aussi le parent lui-même
      childCategoryIds.push(parentId);

      // Charger tous les produits
      this.prodSrv.getProduct().subscribe((products: any[]) => {
        this.allProducts = products;

        // Filtrer les produits par les IDs de catégorie collectés
        this.products = products.filter(p => childCategoryIds.includes(p.categoryId));
      });
    });
  }

   categoryList: any[] = [];
  parentCategories: any[] = [];
  productList: any[]=[];
  childCategories: { [key: number]: any[] } = {};

  
  

 

  navigateToProducts(parentCategoryId: number) {
  this.router.navigate(['/products', parentCategoryId]);
}
addToCart(productId: number) {
  const userId = 1; // 🔒 Remplacer plus tard par AuthService.getUserId()

  // 1️⃣ Vérifie si le produit existe déjà dans le panier
  this.prodSrv.getCartItems().subscribe((cartItems: any[]) => {
    const existingItem = cartItems.find(item => item.userId === userId && item.productId === productId);

    if (existingItem) {
      // 2️⃣ S'il existe, augmente la quantité et fait un PUT
      const updatedItem = { ...existingItem, quantity: existingItem.quantity + 1 };

      this.prodSrv.updateCartItem(updatedItem).subscribe({
        next: () => alert('Quantité mise à jour 🛒'),
        error: () => alert('Erreur mise à jour ❌')
      });

    } else {
      // 3️⃣ Sinon, ajoute le produit
      const newItem = {
        userId: userId,
        productId: productId,
        quantity: 1
      };

      this.prodSrv.addToCart(newItem).subscribe({
        next: () => alert('Produit ajouté au panier 🛒'),
        error: () => alert('Erreur ajout au panier ❌')
      });
    }
  });
}



  

  getAllProducts(){
    this.prodSrv.getProducts().subscribe((res:any)=>{
      this.productList = res;
    })
  }

  getAllCategories() {
  this.prodSrv.getCategory().subscribe((res: any) => {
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



