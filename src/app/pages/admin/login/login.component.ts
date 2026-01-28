import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  loginObj: any = {
    userName: '',
    password:''
  };

  constructor(private router: Router){}

  onLogin() {
    if(this.loginObj.userName == "admin" && this.loginObj.password == "334455"){
      this.router.navigateByUrl('/products')

    }
    else if (this.loginObj.userName === 'user' && this.loginObj.password === '112233') {
    this.router.navigateByUrl('/shop');
  } 
    else{
      alert('wrong credentials')
    }
  }

}
