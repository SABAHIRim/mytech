// import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-cart-checkout',
  templateUrl: './cart-checkout.component.html',
  styleUrls: ['./cart-checkout.component.css'],
  standalone: true,
  imports: [CommonModule, HttpClientModule,  FormsModule]
})
export class CartCheckoutComponent implements OnInit {
  selectedMethod: 'card' | 'home' = 'card';

  cartItems: any[] = [];
  userId = 1; // à remplacer plus tard avec AuthService.getUserId()

   // 🔥 Code promo
  promoCode: string = '';
  discount = 0;
  discountType: 'percentage' | 'fixed' | 'free_shipping' | null = null;
  promoMessage: string = '';

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.loadCart();
  }

 

  get newTotal(): number {
  const baseTotal = this.subtotal + this.tax;

  if (this.discountType === 'percentage') {
    return baseTotal - (this.discount / 100 * this.subtotal);
  } else if (this.discountType === 'fixed') {
    return Math.max(0, baseTotal - this.discount);
  } else {
    return baseTotal;
  }
}

confirmOrder() {
  const deliveryAddress = {
    name: (document.querySelector('#addressSection input:nth-child(2)') as HTMLInputElement)?.value || '',
    address: (document.querySelector('#addressSection input:nth-child(4)') as HTMLInputElement)?.value || '',
    city: (document.querySelector('#addressSection input:nth-child(6)') as HTMLInputElement)?.value || '',
    postalCode: (document.querySelector('#addressSection input:nth-child(8)') as HTMLInputElement)?.value || '',
    phone: (document.querySelector('#addressSection input:nth-child(10)') as HTMLInputElement)?.value || ''
  };

  const order = {
    orderId: 'ORD-' + Math.floor(Math.random() * 100000),
    userId: this.userId,
    items: this.cartItems.map(item => ({
      productId: item.productId,
      productName: item.name,
      productPrice: item.price,
      quantity: item.quantity
    })),
    subtotal: this.subtotal,
    tax: this.tax,
    discount: this.discount,
    newTotal: this.newTotal,
    paymentMethod: this.selectedMethod,
    deliveryAddress,
    createdAt: new Date().toISOString()
  };

  this.http.post('http://localhost:3000/Orders', order).subscribe(() => {
    alert('✅ Commande enregistrée avec succès');
  });
}



  applyPromoCode(): void {
    if (!this.promoCode.trim()) return;

    this.http.get<any[]>('http://localhost:3000/PromoCodes').subscribe(codes => {
      const promo = codes.find(p => p.code.toLowerCase() === this.promoCode.toLowerCase() && p.isActive);

      if (!promo) {
        this.promoMessage = '❌ Code invalide ou expiré';
        this.discount = 0;
        this.discountType = null;
        return;
      }

      const now = new Date();
      const expiry = new Date(promo.expiresAt);

      if (now > expiry || promo.usedCount >= promo.maxUsage) {
        this.promoMessage = '⚠️ Code expiré ou limite atteinte';
        this.discount = 0;
        this.discountType = null;
        return;
      }

      this.discount = promo.value;
      this.discountType = promo.discountType;
      this.promoMessage = `✅ Code ${promo.code} appliqué : ${promo.discountType === 'percentage' ? promo.value + '% de réduction' : '-' + promo.value + ' MAD'}`;
    });
  }


  loadCart(): void {
    // 1️⃣ Récupère tous les produits
    this.http.get<any[]>('http://localhost:3000/Product').subscribe(products => {
      // 2️⃣ Récupère les items du panier de l'utilisateur
      this.http.get<any[]>(`http://localhost:3000/Cart?userId=${this.userId}`).subscribe(cart => {
        // 3️⃣ Fusionne chaque cartItem avec les infos du produit correspondant
        this.cartItems = cart.map(item => {
          const product = products.find(p => p.productId === item.productId);
          return {
            ...item,
            name: product?.productName,
            price: product?.productPrice,
            image: product?.productImageUrl
          };
        });
      });
    });
  }

  get subtotal(): number {
    return this.cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  }

  get tax(): number {
    return 0.10; // valeur fixe pour test
  }

  get total(): number {
    return this.subtotal + this.tax;
  }

  increment(item: any): void {
    item.quantity++;
    this.updateCartItem(item);
  }

  decrement(item: any): void {
    if (item.quantity > 1) {
      item.quantity--;
      this.updateCartItem(item);
    }
  }

  removeItem(item: any): void {
    this.http.delete(`http://localhost:3000/Cart/${item.id}`).subscribe(() => {
      this.cartItems = this.cartItems.filter(i => i.id !== item.id);
    });
  }

  updateCartItem(item: any): void {
    this.http.put(`http://localhost:3000/Cart/${item.id}`, item).subscribe();
  }

  selectMethod(method: 'card' | 'home'): void {
    this.selectedMethod = method;
  }
}
