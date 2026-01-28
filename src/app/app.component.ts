import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';
import { RouterOutlet } from '@angular/router';

import { HeaderComponent } from "./pages/admin/website/header/header.component";
import { HeadComponent } from "./pages/admin/website/head/head.component";
import { FooterComponent } from "./pages/admin/website/footer/footer.component";
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
    schemas: [CUSTOM_ELEMENTS_SCHEMA] ,// ✅ ici c’est bon

  standalone: true,
  imports: [RouterOutlet, HeaderComponent, HeadComponent, FooterComponent, CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'mytech';
  isCommonPage = false;

  constructor(private router: Router) {
    // écoute les changements de route
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe((event: NavigationEnd) => {
        // ici tu peux adapter pour exclure d'autres routes aussi
      const excludedRoutes = ['/login', '/', '/checkout', '/category', '/products']; // 👈 ajoute ici
    this.isCommonPage = excludedRoutes.includes(event.url);
        // this.isLoginPage = event.url === '/login';
      });
  }
}
