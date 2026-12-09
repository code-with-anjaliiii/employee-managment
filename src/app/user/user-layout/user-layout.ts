import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Auth } from '../../services/auth';

@Component({
  selector: 'app-user-layout',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './user-layout.html',
  styleUrl: './user-layout.css',
})
export class UserLayout {

  constructor(
    private auth: Auth,
    private router: Router
  ) { }


  logout() {
    const isConfirm = confirm('Are you sure you want to logout!')

    if (isConfirm) {
      localStorage.removeItem('loggedInUser');

      this.router.navigate(['/login'])
      replaceUrl: true;
    }
  }
}
