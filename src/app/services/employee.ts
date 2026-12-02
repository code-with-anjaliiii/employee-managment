
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {

  employees: any[] = [];
  constructor() {
    const savedData = localStorage.getItem('employees');
    if (savedData) {
      this.employees = JSON.parse(savedData);
    }
  }

  // Get employees
  getEmployees() {
    return this.employees;
  }

  // Save employees
  saveEmployees() {
    localStorage.setItem('employees', JSON.stringify(this.employees));
  }

  // Add employee
  addEmployee(employee: any) {
    this.employees.push(employee);
    this.saveEmployees();
  }

  // Delete employee
  deleteEmployee(id: string) {
    this.employees = this.employees.filter(emp => emp.employeeId !== id);
    this.saveEmployees();
  }

  // Update employee
  updateEmployee(id: string, data: any) {
    const index = this.employees.findIndex(emp => emp.employeeId === id);
    if (index !== -1) {
      this.employees[index] = data;
      this.saveEmployees();
    }
  }
}
