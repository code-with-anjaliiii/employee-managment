import { Component } from '@angular/core';
import { Auth } from '../../services/auth';
import { FormControl, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  imports: [ReactiveFormsModule, RouterLink],
  selector: 'app-forgot',
  styleUrl: './forgot.css',
  templateUrl: './forgot.html',
})
export class Forgot {

  constructor(private auth: Auth) { }
  forgotForm = new FormGroup({
    email: new FormControl('', [
      Validators.required,
      Validators.email
    ]),
    newPassword: new FormControl('', [
      Validators.required
    ])
  });
  submitForm() {
    if (this.forgotForm.invalid) {
      alert('Please fill all fields!');
      return;
    }
    const email = this.forgotForm.value.email!;
    const newPassword = this.forgotForm.value.newPassword!;
    const result = this.auth.forgotPassword(email, newPassword);

    if (result) {
      alert('Password updated successfully!');
      this.forgotForm.reset();
    } else {
      alert('Email not registered!');
    }
  }
}