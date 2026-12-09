import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormControl, FormGroup, Validators } from '@angular/forms';
import { Auth } from '../../services/auth';
import { Router, RouterLink } from '@angular/router';

@Component({
  imports: [ReactiveFormsModule, CommonModule, RouterLink],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
  constructor(private auth: Auth,
    private router: Router
  ) { }

  loginForm = new FormGroup({

    email: new FormControl('', [
      Validators.email,
      Validators.required
    ]),

    password: new FormControl('', [
      Validators.required,
      Validators.minLength(8)
    ])
  });

  submitForm() {
    const email = this.loginForm.value.email!;
    const password = this.loginForm.value.password!;

    const result = this.auth.login(email, password);

    if (result) {
      alert('Login Successful');
      this.loginForm.reset();

      if (result.role === 'admin') {
        this.router.navigate(['/dashboard']);
      } else {
        this.router.navigate(['/user/dashboard']);
      }

    } else {
      alert('Invalid Email or Password!');
    }
  }
}