import { CommonModule } from '@angular/common';
import { Component, OnInit, } from '@angular/core';
import { ReactiveFormsModule,FormControl, FormGroup, Validators, Validator, FormsModule } from '@angular/forms';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Shared } from './shared';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterLink,  ReactiveFormsModule, FormsModule, RouterOutlet, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.css'
})

export class App{
 constructor(private sharedService: Shared){}
 onSearch(event: Event) {
  const value = (event.target as HTMLInputElement).value;

  this.sharedService.sendFilter(value);
}
 }
