// import { CommonModule } from '@angular/common';
// import { Component, OnInit, } from '@angular/core';
// import { ReactiveFormsModule, FormControl, FormGroup, Validators, Validator, FormsModule } from '@angular/forms';

// @Component({
//   imports: [ReactiveFormsModule, CommonModule, FormsModule],
//   selector: 'app-employee-filter',
//   styleUrl: './employee-filter.css',
//   templateUrl: './employee-filter.html',
// })
// export class EmployeeFilter{
//   title: string = "Employee-Management";
//   employees: any[] = [];
//   searchName = '';
//   selectedDepartment = '';
//   selectedStatus = '';
//   filterEmployees: any[] = [...this.employees]
//   editPopup: boolean = false;
//   editId: string = '';

//   //myForm
//   myForm = new FormGroup({
//     employeeId: new FormControl('', [
//       Validators.required
//     ]),
//     firstName: new FormControl('', [
//       Validators.required
//     ]),

//     lastName: new FormControl('', [
//       Validators.required
//     ]),

//     email: new FormControl('', [
//       Validators.required,
//       Validators.email
//     ]),

//     phone: new FormControl('', [
//       Validators.required,
//       Validators.pattern('^[6-9][0-9]{9}$')
//     ]),

//     joiningDate: new FormControl('', [
//       Validators.required
//     ]),

//     department: new FormControl('', [
//       Validators.required
//     ]),

//     designation: new FormControl('', [
//       Validators.required
//     ]),

//     employmentType: new FormControl('', [
//       Validators.required
//     ]),

//     status: new FormControl('', [
//       Validators.required
//     ]),

//     salary: new FormControl('', [
//       Validators.required,
//       Validators.min(1)
//     ]),

//     address: new FormControl('', [
//       Validators.required
//     ]),
//   })

//   // editForm
//   editForm = new FormGroup({
//     employeeId: new FormControl(''),
//     firstName: new FormControl(''),
//     lastName: new FormControl(''),
//     email: new FormControl(''),
//     phone: new FormControl(''),
//     joiningDate: new FormControl(''),
//     department: new FormControl(''),
//     designation: new FormControl(''),
//     employmentType: new FormControl(''),
//     status: new FormControl(''),
//     salary: new FormControl(''),
//     address: new FormControl(''),
//   })


//   ngOnInit(): void {
//     const savedData = localStorage.getItem('employees')
//     if (savedData) {
//       this.employees = JSON.parse(savedData)
//     }
//     this.filterEmployees = [...this.employees]
//   }

//   //add employee
//   addEmployee() {
//     if (this.myForm.invalid) {
//       alert("Fields are required");
//       return;
//     }
//     const newEmployee = this.myForm.value;
//     this.employees.push(newEmployee);
//     localStorage.setItem('employees', JSON.stringify(this.employees));
//     alert("submitted")
//     this.applyFilter();
//     this.myForm.reset();
//   }
//   //use filter 
//   applyFilter() {
//     this.filterEmployees = this.employees.filter(emp => {
//       const searchMatch = `${emp.firstName} ${emp.lastName}`.toLowerCase().includes(this.searchName.toLowerCase())

//       const departmentMatch = !this.selectedDepartment ||
//         emp.department === this.selectedDepartment

//       const statusMatch = !this.selectedStatus ||
//         emp.status === this.selectedStatus

//       return searchMatch && departmentMatch && statusMatch
//     })
//   }

//   deleteEmployee(id: string) {
//     if (confirm("Are you sure you want to delete this employee...?")) {
//       this.employees = this.employees.filter(u => u.employeeId !== id)
//       localStorage.setItem('employees', JSON.stringify(this.employees))
//       this.applyFilter()
//     }
//   }

//   editEmployee(emp: any) {
//     const selectedEmployee = this.employees.find(u => u.employeeId === emp.employeeId);
//     if (selectedEmployee) {
//       this.editPopup = true;
//       this.editId = emp.employeeId;
//       this.editForm.patchValue(selectedEmployee)
//     }
//   }

 

//   updateEmployee(){
//     if(this.editForm.invalid){
//       alert("Form details invaild")
//       return;
//     }
//     //editform ki value nikali
//     const updateData = this.editForm.value
//     const index = this.employees.findIndex(emp => emp.employeeId === this.editId);
//     if (index !== -1) {
//   this.employees[index] = updateData;
//    localStorage.setItem('employees', JSON.stringify(this.employees))
//       this.applyFilter()
//        this.editPopup = false;
//         alert("Employee edit successfully")
//     this.editForm.reset()
// }
//   }

//   //close popup
//   close() {
//     this.editPopup = false;
//     this.editForm.reset()
//     return;
//   }

//    get total() {
//     return this.employees.length;
//   }

//   get Active() {
//     return this.employees.filter(u => u.status === 'Active').length;
//   }

//   get Inactive() {
//     return this.employees.filter(u => u.status === 'Inactive').length;
//   }
// }

