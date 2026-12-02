import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { EmployeeService } from '../services/employee';

@Component({
  selector: 'app-employee-profile',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './employee-profile.html',
  styleUrl: './employee-profile.css'
})
export class EmployeeProfileComponent implements OnInit {

  employee: any = [];

  constructor(
    private route: ActivatedRoute,
    private employeeService: EmployeeService
  ) { }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
const employees = this.employeeService.getEmployees();
    this.employee = employees.find(
      emp => String(emp.employeeId) === String(id)
    );
  }
  getPhoneDisplay(phone: any): string{
    return Array.isArray(phone)
    ? phone.join(',')
    : phone || '';
  }
}