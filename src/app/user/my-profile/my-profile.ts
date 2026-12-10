import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EmployeeService } from '../../services/employee';
import { ReactiveFormsModule, FormControl, FormGroup, Validators } from '@angular/forms';
import { validate } from '@angular/forms/signals';
import { first } from 'rxjs';


@Component({
  imports: [CommonModule, ReactiveFormsModule],
  selector: 'app-my-profile',
  styleUrl: './my-profile.css',
  templateUrl: './my-profile.html',
})
export class MyProfile implements OnInit {

  constructor(private employeeService: EmployeeService) { }

  isEdit: boolean = false;
  employee: any = {};

  ngOnInit(): void {
    const loggedInUser = localStorage.getItem('loggedInUser');

    if (loggedInUser) {
      this.employee = JSON.parse(loggedInUser)

      const employees = this.employeeService.getEmployees();

      const find = employees.find(emp =>
        emp.email.toLowerCase() === this.employee.email.toLowerCase()
      )
      if (find) {
        this.employee = find;
      }

      this.myForm.patchValue({
        employeeId: find.employeeId,
        firstName: find.firstName,
        lastName: find.lastName,
        email: find.email,
        phone: find.phone,
        joiningDate: find.joiningDate,
        department: find.department,
        designation: find.designation,
        employmentType: find.employmentType,
        address: find.address
      });
    }
  }

  myForm = new FormGroup({
    employeeId: new FormControl(''),
    firstName: new FormControl(''),
    lastName: new FormControl(''),
    email: new FormControl(''),
    phone: new FormControl(''),
    joiningDate: new FormControl(''),
    department: new FormControl(''),
    designation: new FormControl(''),
    employmentType: new FormControl(''),
    address: new FormControl('')
  });


  updateProfile() {
    if (this.myForm.invalid) {
      alert('Invaild Details')
      return;
    }
    const updateData = this.myForm.value;
    this.employeeService.updateEmployee(
      this.employee.employeeId,
      updateData
    )
    alert('update successfully!')
  }

  editProfile() {
    this.isEdit = true;
  }

  clear() {
    this.isEdit = false;
    this.myForm.patchValue({
      email: this.employee.email,
      phone: this.employee.phone
    });
  }
}


