
import { Injectable } from '@angular/core';
import { Employee } from '../models/employee';

export interface User {
  name: string;
  email: string;
  password: string;
  role: 'admin' | 'user';
}


@Injectable({
  providedIn: 'root'
})
export class Auth {
  constructor() {
    let users = JSON.parse(localStorage.getItem('users') || '[]');

    const adminExists = users.find((u: User) => u.role === 'admin');

    if (!adminExists) {
      const admin: User = {
        name: 'Admin',
        email: 'admin@spacesofttech.com',
        password: 'Admin@123',
        role: 'admin'
      };
      users.push(admin);
      localStorage.setItem('users', JSON.stringify(users));
    }
  }

  //Sign up 
  signup(employee: any) {
    //string to js array
    let users = JSON.parse(localStorage.getItem('users') || '[]');
    const existUser = users.find((u: any) => u.email === employee.email
    );

    if (existUser) {
      alert('Email already registered!');
      return false;
    }
    employee.role = 'user';
    users.push(employee);
    //js array ko string
    localStorage.setItem('users', JSON.stringify(users));
    return true;
  }

  //login 
  login(email: string, password: string) {
    let users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find((u: any) =>
      u.email === email && u.password === password
    );

    if (user) {
      localStorage.setItem('loggedInUser', JSON.stringify(user));
      return user;
    }
    return false;
  }

  //forget password
  forgotPassword(email: string, newPassword: string) {
    let users = JSON.parse(localStorage.getItem('users') || '[]');
    const index = users.findIndex((u: any) => u.email === email);

    if (index === -1) {
      return false;
    }

    users[index].password = newPassword;
    localStorage.setItem('users', JSON.stringify(users));
    return true;
  }
}