// import { Component } from '@angular/core';

// @Component({
//   selector: 'app-product-detail',
//   imports: [],
//   templateUrl: './product-detail.component.html',
//   styleUrl: './product-detail.component.css'
// })
// export class ProductDetailComponent {

// }
// import { Component, OnInit } from '@angular/core';
// import { ActivatedRoute , RouterLink} from '@angular/router';
// import { ProductService } from '../../../../services/product/product.service';
// import { CommonModule } from '@angular/common';

// @Component({
//   selector: 'app-product-detail',
//  imports: [CommonModule],

//   templateUrl: './product-detail.component.html',
//   styleUrls: ['./product-detail.component.css']
// })
// export class ProductDetailComponent implements OnInit {
//   product: any;

//   constructor(private route: ActivatedRoute, private productService: ProductService) {}

//   ngOnInit(): void {
//     const id = Number(this.route.snapshot.paramMap.get('id'));
//     this.productService.getProduct().subscribe((products: any[]) => {
//       this.product = products.find(p => p.productId === id);
//     });
//   }
// }
import { Component, OnInit, AfterViewInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductService } from '../../../../services/product/product.service';
import { CommonModule } from '@angular/common';

declare var $: any;

@Component({
  selector: 'app-product-detail',
  imports: [CommonModule,

  ],
  templateUrl: './product-detail.component.html',
  styleUrls: ['./product-detail.component.css']
})
export class ProductDetailComponent implements OnInit, AfterViewInit {
  product: any;

  constructor(private route: ActivatedRoute, private prodSrv: ProductService) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.prodSrv.getProduct().subscribe((products: any[]) => {
      this.product = products.find(p => p.productId === id);
    });
  }

  ngAfterViewInit(): void {
    setTimeout(() => {
      $('#slider').owlCarousel({
        items: 1,
        loop: true,
        nav: true,
        autoplay: true
      });

      $('#thumb').owlCarousel({
        items: 4,
        margin: 10,
        nav: true,
        center: true
      });
    }, 1000);
  }
}

