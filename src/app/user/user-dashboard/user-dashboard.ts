
import { Component, OnInit } from '@angular/core';
import { CommonModule, } from '@angular/common';
import { AttendanceService } from '../../services/attendance';
import { EmployeeService } from '../../services/employee';
import { Attendance } from '../../models/attendance';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-user-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './user-dashboard.html',
  styleUrl: './user-dashboard.css'
})
export class UserDashboard implements OnInit {

  user: any = '';
  myAttendence: Attendance[] = [];
  selectedMonth: string = new Date().toISOString().slice(0, 7);
  employeeId: string = '';

  constructor(private employeeService: EmployeeService,
    private attendenceService: AttendanceService
  ) { }

  ngOnInit() {
    const loggedUser = localStorage.getItem('loggedInUser');

    if (loggedUser) {
      this.user = JSON.parse(loggedUser);

      // Email se employee find karna
      const employees = this.employeeService.getEmployees();


      const employee = employees.find(emp =>
        emp.email.toLowerCase() === this.user.email.toLowerCase()
      );
      if (employee) {
        this.employeeId = employee.employeeId;
        this.loadAttendance();
      }


      // if (employee) {
      //   // Employee ID se attendance filter karna
      //   const allAttendance = this.attendenceService.getAttendance();

      //   this.myAttendence = allAttendance.filter(a => a.employeeId === employee.employeeId);
      // }
    }
  }

  presentDays() {
    return this.myAttendence.filter(item => item.status === 'Present').length;
  }



  leaveDays() {
    return this.myAttendence.filter(item => item.status === 'Leave').length;
  }

  totalMonthlyHours() {
    const today = new Date();

    const monthlyAttendance = this.myAttendence.filter(item => {
      const date = new Date(item.date);

      return item.status === 'Present' &&
        date.getMonth() === today.getMonth() &&
        date.getFullYear() === today.getFullYear() &&
        item.checkIn && item.checkOut;
    });

    let totalMinutes = 0;

    monthlyAttendance.forEach(item => {
      const start = new Date(`1970-01-01T${item.checkIn}`);
      const end = new Date(`1970-01-01T${item.checkOut}`);

      totalMinutes += (end.getTime() - start.getTime()) / 60000;
    });

    const hours = Math.floor(totalMinutes / 60);
    const minutes = Math.floor(totalMinutes % 60);

    return `${hours}h ${minutes}m`;
  }

  loadAttendance() {
    const allAttendance = this.attendenceService.getAttendance();

    console.log('Selected Month:', this.selectedMonth);

    this.myAttendence = allAttendance.filter(a =>
      a.employeeId === this.employeeId &&
      a.date.startsWith(this.selectedMonth)
    );

    console.log('Filtered Data:', this.myAttendence);
  }
}
