import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AddressbookService } from '../services/addressbook.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Token } from '@angular/compiler';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './login.component.html'
})
export class LoginComponent {
  loginData = { userName: '', passWord: '' };

  constructor(private service: AddressbookService, private router: Router) {}

  login() {
  this.service.login(this.loginData).subscribe({
    next: (res: any) => {

      // ✅ Store token
      console.log("Token received:",res.token);
      console.log(res.token)
      console.log(res)
      localStorage.setItem('token', res.token);

      this.router.navigate(['/dashboard']);
    },
    error: (err) => {
      alert("Invalid UserName or Password");
    }
  });
}

  goToRegister() {
    this.router.navigate(['/register']);
  }
}
