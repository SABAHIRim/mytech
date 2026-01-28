import { Component } from '@angular/core';
import { Observable, map, retry } from 'rxjs';
import { ProductService } from '../../../services/product/product.service';
import { CommonModule } from '@angular/common';
import { Constant } from '../../../services/constant/constant';

@Component({
  selector: 'app-categories',
  imports: [CommonModule],
  templateUrl: './categories.component.html',
  styleUrl: './categories.component.css'
})
export class CategoriesComponent {
  products$:Observable<any>;
  http: any;
  constructor(private productSrv: ProductService){
    this.products$ = this.productSrv.getCategory().pipe(
      map((item:any)=> item


      )
    );
  }



  getAllCategory(){
    

  }

}
