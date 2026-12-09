import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Shared } from '../../shared';
import { Router } from '@angular/router';

@Component({
  selector: 'app-admin-layout',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './admin-layout.html',
  styleUrl: './admin-layout.css',
})
export class AdminLayout {

  constructor(private sharedService: Shared,
    private router: Router
  ) {}

  onSearch(event: Event) {
    const value = (event.target as HTMLInputElement).value;
    this.sharedService.sendFilter(value);
  }
  logout() {
 const isConfirm = confirm('Are you sure you want to logout!')

 if(isConfirm){
  localStorage.removeItem('loggedInUser');

  this.router.navigate(['/login'])
  replaceUrl: true;
 }
}
}