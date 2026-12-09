import { Component } from '@angular/core';
import { Auth } from '../../services/auth';
import { Router, RouterLink } from '@angular/router';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  imports: [ReactiveFormsModule, CommonModule, RouterLink],
  selector: 'app-signup',
  styleUrl: './signup.css',
  templateUrl: './signup.html',
})
export class Signup {

   constructor(private auth: Auth,
  private router: Router
 ) { }
  signupForm = new FormGroup({
    name: new FormControl('', Validators.required),

    email: new FormControl('', [
      Validators.required,
      Validators.email
    ]),

     password: new FormControl('', [
      Validators.required,
      Validators.minLength(8)
        ]),
  confirmPassword: new FormControl('', [
      Validators.required
        ])

  });

  submitForm() {
    const password = this.signupForm.value.password;
    const confirmPassword = this.signupForm.value.confirmPassword;

    if (password !== confirmPassword) {
      alert('Passwords do not match!');
      return;
    }

  const user = {
  name: this.signupForm.value.name,
  email: this.signupForm.value.email,
  password: this.signupForm.value.password
};
const result = this.auth.signup(user);

if (result) {
  alert('Registration successful!');
    this.router.navigate(['/login']);
  this.signupForm.reset();
}
}
}
