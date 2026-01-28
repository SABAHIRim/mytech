import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Constant } from '../constant/constant';
import { Observable } from 'rxjs/internal/Observable';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  constructor(private http: HttpClient) { }

  getCategory(){
    return this.http.get(Constant.API_END_POINT + Constant.METHODS.CATEGORY);
  }

  getProducts(){
    return this.http.get(Constant.API_END_POINT + Constant.METHODS.PRODUCT);
  }

  saveProduct(obj: any){
    return this.http.post(Constant.API_END_POINT + Constant.METHODS.PRODUCT, obj);
  }

  updateProduct(obj: any){
    return this.http.put(Constant.API_END_POINT + Constant.METHODS.PRODUCT, obj);
  }

  deleteProduct(id: any){
    return this.http.delete(Constant.API_END_POINT + Constant.METHODS.DELETE_PRODUCT + id);
  }
  getCategor(): Observable<any[]> {
  return this.http.get<any[]>(Constant.API_END_POINT + Constant.METHODS.CATEGORY);
}

getProduct(): Observable<any[]> {
  return this.http.get<any[]>(Constant.API_END_POINT + Constant.METHODS.PRODUCT);
}

addToCart(cartItem: { userId: number, productId: number, quantity: number }) {
  return this.http.post(Constant.API_END_POINT + Constant.METHODS.CART, cartItem);
}

getCartByUser(userId: number) {
  return this.http.get<any[]>(`${Constant.API_END_POINT}${Constant.METHODS.CART}?userId=${userId}`);
}

deleteCartItem(cartId: number) {
  return this.http.delete(`${Constant.API_END_POINT}${Constant.METHODS.CART}/${cartId}`);
}
getLogo() {
  return this.http.get<any[]>('http://localhost:3000/Logo');
}


getCartItems() {
  return this.http.get<any[]>('http://localhost:3000/Cart');
}


updateCartItem(item: any) {
  return this.http.put(`http://localhost:3000/Cart/${item.id}`, item);
}


}
