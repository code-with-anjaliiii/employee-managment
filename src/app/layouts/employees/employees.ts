import { CommonModule } from '@angular/common';
import { EmployeeService } from '../../services/employee';
import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators, ReactiveFormsModule, FormsModule, FormArray } from '@angular/forms';
import { Shared } from '../../shared';
import { ChangeDetectorRef } from '@angular/core';
import * as XLSX from 'xlsx';
import { RouterLink } from '@angular/router';


@Component({
  imports: [CommonModule, ReactiveFormsModule, FormsModule, RouterLink],
  selector: 'app-employees',
  styleUrl: './employees.css',
  templateUrl: './employees.html',
})
export class Employees implements OnInit{
  
  employees: any[] = [];
  filterEmployees: any[] = [];

  searchName = '';
  selectedDepartment = '';
  selectedStatus = '';

  editPopup = false;
  editId = '';

  currentPage = 1;
  pageSize = 10;

  constructor(
    private employeeService: EmployeeService,
    private sharedService: Shared,
    private cdr: ChangeDetectorRef
  ) { }

  // excel import file name lane ke liye
  selectedFileName = '';

  //Import to excel

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];

    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e: any) => {
      const workbook = XLSX.read(e.target.result, { type: 'array', cellDates: true });
      const sheet = workbook.Sheets[workbook.SheetNames[0]];
      const data = XLSX.utils.sheet_to_json(sheet);

      data.forEach((emp: any) => {
        const employee = {
          employeeId: emp.employeeId,
          firstName: emp.firstName,
          lastName: emp.lastName,
          email: emp.email,
          phone: emp.phone,
          joiningDate: emp.joiningDate
            ? new Date(emp.joiningDate).toLocaleDateString('en-GB')
            : '',
          department: emp.department,
          designation: emp.designation,
          employmentType: emp.employmentType,
          status: emp.status,
          salary: emp.salary,
          address: emp.address
        };

        const existing = this.employeeService.getEmployees().find(
          (e: any) => String(e.employeeId) === String(employee.employeeId)
        );

        if (existing) {
          this.employeeService.updateEmployee(employee.employeeId, {
            ...existing,
            ...Object.fromEntries(
              Object.entries(employee).filter(
                ([key, value]) => value !== undefined && value !== null && value !== ''
              )
            )
          });
        } else {
          this.employeeService.addEmployee(employee);
        }
      });

      this.employees = this.employeeService.getEmployees();
      this.applyFilter();
      this.cdr.detectChanges();
      this.sharedService.sortList(this.employees);
      alert('Excel Import Successful!');
    };

    reader.readAsArrayBuffer(file);
  }

  //Emport to Excel
  exportExcel() {
    // Employee data lena
    const data = this.employeeService.getEmployees();

    //JSON ko excel sheet me convert krna
    const workSheet = XLSX.utils.json_to_sheet(data);
    console.log(workSheet);

    // Workbook create karna
    const workBook = XLSX.utils.book_new()

    // Worksheet ko workbook mein add karna
    XLSX.utils.book_append_sheet(workBook, workSheet, 'Employees');

    // Excel file download karna
    XLSX.writeFile(workBook, 'Employees.xlsx');
    this.sharedService.sortList(this.employees);
  }

  ngOnInit(): void {
    this.employees = this.employeeService.getEmployees();

    //employee sort list
    this.sharedService.sortList(this.employees);

    this.filterEmployees = [...this.employees];

    this.sharedService.filterValue.subscribe(value => {
      this.searchName = value;
      this.applyFilter();
      this.cdr.detectChanges();
    });
  }

  myForm = new FormGroup({
    employeeId: new FormControl('', [
      Validators.required
    ]),
    firstName: new FormControl('', [
      Validators.required
    ]),

    lastName: new FormControl('', [
      Validators.required
    ]),

    email: new FormControl('', [
      Validators.required,
      Validators.email
    ]),

    phone: new FormArray([
      new FormControl('', [
        Validators.required,
        Validators.pattern('^[6-9][0-9]{9}$')
      ])
    ]),

    joiningDate: new FormControl('', [
      Validators.required
    ]),

    department: new FormControl('', [
      Validators.required
    ]),

    designation: new FormControl('', [
      Validators.required
    ]),

    employmentType: new FormControl('', [
      Validators.required
    ]),

    status: new FormControl('', [
      Validators.required
    ]),

    salary: new FormControl('', [
      Validators.required,
      Validators.min(1)
    ]),

    address: new FormControl('', [
      Validators.required
    ]),
  })

  // editForm
  editForm = new FormGroup({
    employeeId: new FormControl(''),
    firstName: new FormControl(''),
    lastName: new FormControl(''),
    email: new FormControl('', [
      Validators.email]),
    phone: new FormArray([
      new FormControl('', [
        Validators.pattern('^[6-9][0-9]{9}$')
      ])
    ]),

    joiningDate: new FormControl(''),
    department: new FormControl(''),
    designation: new FormControl(''),
    employmentType: new FormControl(''),
    status: new FormControl(''),
    salary: new FormControl(''),
    address: new FormControl(''),
  })


  // Add Employee
  addEmployee() {
    if (this.myForm.invalid) {
      alert('Fields are required');
      return;
    }

    const employeeId = this.myForm.value.employeeId;
    const isDuplicate = this.employeeService
      .getEmployees()
      .some(emp => emp.employeeId === employeeId);

    if (isDuplicate) {
      alert('Employee ID already exists!');
      return;
    }

    this.employeeService.addEmployee(this.myForm.value);
    this.employees = this.employeeService.getEmployees();
    this.applyFilter();
    this.cdr.detectChanges();

    alert('Submitted');
    this.myForm.reset();
  }


  // Search and Filter
  applyFilter() {
    this.filterEmployees = this.employees.filter(emp => {
      const fullName = (
        (emp.firstName || '') + ' ' + (emp.lastName || '')
      ).toLowerCase();

      const search = this.searchName.toLowerCase().trim();

      // Phone array aur old string dono handle honge
     const phoneMatch = Array.isArray(emp.phone)
  ? emp.phone.some((p: any) => String(p).includes(search))
  : String(emp.phone || '').includes(search);

      const searchMatch =
        fullName.includes(search) ||
        String(emp.email || '').toLowerCase().includes(search) ||
        phoneMatch ||
        String(emp.employeeId || '').toLowerCase().includes(search);

      const departmentMatch =
        !this.selectedDepartment ||
        emp.department === this.selectedDepartment;

      const statusMatch =
        !this.selectedStatus ||
        emp.status === this.selectedStatus;

      return searchMatch && departmentMatch && statusMatch
    });

    this.currentPage = 1;
  }

  // Delete
  deleteEmployee(id: string) {
    if (confirm('Are you sure you want to delete this employee?')) {

      this.employeeService.deleteEmployee(id);

      this.employees = this.employeeService.getEmployees();
      this.applyFilter();
      this.cdr.detectChanges();
    }
  }

  // Edit
  // editEmployee(emp: any) {
  //   const selectedEmployee = this.employees.find(
  //     u => u.employeeId === emp.employeeId
  //   );

  //   if (selectedEmployee) {
  //     this.editPopup = true;
  //     this.editId = emp.employeeId;
  //     this.editForm.patchValue(selectedEmployee);
  //   }
  // }
  editEmployee(emp: any) {

    const selectedEmployee = this.employees.find(
      u => u.employeeId === emp.employeeId
    );

    if (selectedEmployee) {

      this.editPopup = true;
      this.editId = emp.employeeId;

      const phones = Array.isArray(selectedEmployee.phone)
        ? selectedEmployee.phone
        : [selectedEmployee.phone || ''];

      this.editMobile.clear();

      phones.forEach((phone: string) => {
        this.editMobile.push(
          new FormControl(phone, [
            Validators.required,
            Validators.pattern('^[6-9][0-9]{9}$')
          ])
        );
      });

      this.editForm.patchValue({
        ...selectedEmployee,
        phone: phones
      });

    }
  }

  // Update
  updateEmployee() {
    if (this.editForm.invalid) {
      alert('Form details invalid');
      return;
    }

    const updateData = this.editForm.value;
    this.employeeService.updateEmployee(
      this.editId,
      updateData
    );

    this.employees = [...this.employeeService.getEmployees()];
    this.applyFilter();
    this.cdr.detectChanges();

    this.editPopup = false;
    this.editForm.reset();

    alert('Employee edit successfully');
  }

  // Close Popup
  close() {
    this.editPopup = false;
    this.editForm.reset();
  }

  //pagination
  get totalPages() {
    return Math.ceil(this.filterEmployees.length / this.pageSize);
  }

  get paginatedEmployees() {
    const start = (this.currentPage - 1) * this.pageSize;
    const end = start + this.pageSize;
    return this.filterEmployees.slice(start, end)
  }

  //myForm Array
  get mobile() {
    return this.myForm.get('phone') as FormArray;
  }

  addMobile() {
    this.mobile.push(
      new FormControl('', [
        Validators.required,
        Validators.pattern('^[6-9][0-9]{9}$')
      ])
    )
  }

  removeMobile(index: number) {
    this.mobile.removeAt(index);
  }

  getPhoneDisplay(phone: any): string {
    return Array.isArray(phone)
      ? phone.join(' , ')
      : phone || '';
  }

  // editForm FormArray
  get editMobile() {
    return this.editForm.get('phone') as FormArray;
  }

  addEditMobile() {
    this.editMobile.push(
      new FormControl('', [
        Validators.required,
        Validators.pattern('^[6-9][0-9]{9}$')
      ])
    )
  }

  removeEditMobile(index: number) {
    this.editMobile.removeAt(index);
  }

}

