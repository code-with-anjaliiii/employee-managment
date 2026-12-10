import { Component, OnInit } from '@angular/core';
import { Attendance } from '../../models/attendance';
import { AttendanceService } from '../../services/attendance';
import { EmployeeService } from '../../services/employee';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [RouterLink, RouterLinkActive, FormsModule],
  selector: 'app-attendence',
  styleUrl: './attendence.css',
  templateUrl: './attendence.html',
})
export class Attendence implements OnInit {
  constructor(private attendenceService: AttendanceService,
    private employeeService: EmployeeService
  ) { }

  employeeId: string = '';
  todayAttendance: Attendance | null = null;
  todayDate: string = new Date().toISOString().split('T')[0];
  user: any;

  ngOnInit(): void {
    const loggedInUser = localStorage.getItem('loggedInUser');

    if (loggedInUser) {
      this.user = JSON.parse(loggedInUser)
    }

    if (this.user?.email) {
      const employees = this.employeeService.getEmployees();

      const employee = employees.find(emp => emp.email?.toLowerCase() === this.user.email.toLowerCase());

      if (employee) {
        this.employeeId = employee.employeeId;

        // Employee ID milne ke baad attendance load hogi
        this.loadTodayAttendance();

      } else {
        console.log('Matching employee nahi mila');
      }
    } else {
      console.log('Logged in user nahi mila');
    }
  }



  loadTodayAttendance() {
    const allAttendance = this.attendenceService.getAttendance();
    const find = allAttendance.find(emp => emp.employeeId === this.employeeId && emp.date === this.todayDate);

    if (find) {
      this.todayAttendance = find;
    } else {
      this.todayAttendance = null;
    }
  }


  //cehck in
  checkIn() {
    if (this.todayAttendance?.checkIn) {
      alert('Already Checked In!');
      return;
    }

    const employee = this.employeeService.getEmployees().find(emp => emp.employeeId === this.employeeId);

    if (!employee) {
      alert('Employee not found!');
      return;
    }

    const currentTime = new Date().toTimeString().slice(0, 5);

    if (this.todayAttendance) {
      this.todayAttendance.checkIn = currentTime;
      this.todayAttendance.status = 'Present';
    } else {
      this.todayAttendance = {
        employeeId: employee.employeeId,
        date: this.todayDate,
        firstName: employee.firstName,
        lastName: employee.lastName,
        department: employee.department,
        designation: employee.designation,
        status: 'Present',
        checkIn: currentTime,
        checkOut: ''
      };
    }

    const allAttendance = this.attendenceService.getAttendance();

    const updatedAttendance = allAttendance.filter(a =>
      !(a.employeeId === this.employeeId && a.date === this.todayDate)
    );

    updatedAttendance.push(this.todayAttendance);

    this.attendenceService.saveAttendance(updatedAttendance);

    alert('Check In Successful!');
  }


  // check out
  checkOut() {
    if (!this.todayAttendance?.checkIn) {
      alert('Please Check In first!');
      return;
    }

    if (this.todayAttendance.checkOut) {
      alert('Already Checked Out!');
      return;
    }

    const currentTime = new Date().toTimeString().slice(0, 5);

    this.todayAttendance.checkOut = currentTime;

    const allAttendance = this.attendenceService.getAttendance();

    const updatedAttendance = allAttendance.filter(a =>
      !(a.employeeId === this.employeeId && a.date === this.todayDate)
    );

    updatedAttendance.push(this.todayAttendance);

    this.attendenceService.saveAttendance(updatedAttendance);

    alert('Check Out Successful!');
  }
}
