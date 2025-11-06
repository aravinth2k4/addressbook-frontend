import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AddressbookService } from '../services/addressbook.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './register.component.html'
})
export class RegisterComponent {
  user = { userName: '', passWord: '', name: '', phoneNumber: '' };
  message = '';

  constructor(private service: AddressbookService, private router: Router) { }
  register() {
    this.service.register(this.user).subscribe({
      next: (res) => {
        alert("Registration Successful! Please Login.");
        this.router.navigate(['/login']);
      },
      error: (err) => {
        alert(err.error);
      }
    });
  }

  goToLogin() {
    this.router.navigate(['/login']);
  }

}
