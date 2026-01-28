import { Routes } from '@angular/router';
import { LoginComponent } from './pages/admin/login/login.component';
import { LayoutComponent } from './pages/admin/layout/layout.component';
import { ProductsComponent } from './pages/admin/products/products.component';
import { CategoriesComponent } from './pages/admin/categories/categories.component';
import { LandingComponent } from './pages/admin/website/landing/landing.component';
import { CategoryProductsComponent } from './pages/admin/website/category-products/category-products.component';
import { ProductDetailComponent } from './pages/admin/website/product-detail/product-detail.component';
import { CartCheckoutComponent } from './pages/admin/website/cart-checkout/cart-checkout.component';

export const routes: Routes = [
    {
        path:'',
        redirectTo:'login',
        pathMatch:'full'
    },
    {
        path:'login',
        component:LoginComponent
    },
    { path: 'checkout', component: CartCheckoutComponent },

      { path: 'product-detail/:id', component: ProductDetailComponent },

     {
                path:'shop',
                component:LandingComponent
            },
            {
                path:'products/:id',
                component:CategoryProductsComponent
            },
    
    
    {
        path:'',
        component:LayoutComponent,
        children: [
            {
                path:'products',
                component: ProductsComponent
            },
            {
                path:'category',
                component: CategoriesComponent
            }

        ]
    }

];
