import { Component, OnInit} from '@angular/core';
import { EmployeeService } from '../../services/employee';
import { AttendanceService } from '../../services/attendance';
import { BaseChartDirective } from 'ng2-charts';
import { Chart, ChartConfiguration, ChartType, registerables } from 'chart.js';
import { CommonModule } from '@angular/common';
import { Attendance } from '../../models/attendance';
import { Auth } from '../../services/auth';
import { Route, Router } from '@angular/router';

Chart.register(...registerables);


@Component({
  imports: [BaseChartDirective, CommonModule],
  selector: 'app-dashboard',
  styleUrl: './dashboard.css',
  templateUrl: './dashboard.html',
})
export class Dashboard {
   employees: any[] = [];

  //charts
  attendance: any[] = [];

  //login
  loggedInUser: any;

  constructor(private employeeService: EmployeeService,
    private attendanceService: AttendanceService,
    private auth: Auth,
    private router: Router
  ) { }

  ngOnInit(): void {
    // this.loggedInUser = this.auth.getLoggedInUser()
    this.refreshDashboard();
  }

  refreshDashboard() {
    this.employees = this.employeeService.getEmployees();
    this.attendance = this.attendanceService.getAttendance();
    this.updateDepartmentChart();
  }


  get total() {
    return this.employees.length;
  }

  get active() {
    return this.employees.filter(emp => emp.status === 'Active').length;
  }

  get inactive() {
    return this.employees.filter(emp => emp.status === 'Inactive').length;
  }
  itEmployees() {
    return this.employees.filter(emp => emp.department === 'IT').length;
  }

  hrEmployees() {
    return this.employees.filter(emp => emp.department === 'HR').length;
  }
  salesEmployees() {
    return this.employees.filter(emp => emp.department === 'Sales').length;
  }
  financeEmployees() {
    return this.employees.filter(emp => emp.department === 'Finance').length;
  }
  marketingEmployees() {
    return this.employees.filter(emp => emp.department === 'Marketing').length;
  }

  //Show department table in dashboard
  selectedDepartment = '';
  showDepartment(department: string) {
    this.selectedDepartment =
      this.selectedDepartment === department
        ? ''
        : department;
  }

  get departmentEmployees() {
    return this.employees.filter(emp => emp.department.toLowerCase() === this.selectedDepartment.toLowerCase())
  }

  // Department Pie Chart
  departmentChartType: 'pie' = 'pie';

  departmentChartData: ChartConfiguration<'pie'>['data'] = {
    labels: ['IT', 'HR', 'Sales', 'Finance', 'Marketing'],
    datasets: [
      {
        data: [0, 0, 0, 0, 0],
        backgroundColor: [
          '#3b82f6',
          '#22c55e',
          '#f97316',
          '#a855f7',
          '#ec4899'
        ],
        borderWidth: 2,
        borderColor: '#ffffff'
      }
    ]
  };

  departmentChartOptions: ChartConfiguration<'pie'>['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom'
      },
      title: {
        display: true,
        text: 'Department-wise Employees'
      }
    }
  };


  updateDepartmentChart() {
    this.departmentChartData = {
      labels: ['IT', 'HR', 'Sales', 'Finance', 'Marketing'],

      datasets: [
        {
          data: [
            this.itEmployees(),
            this.hrEmployees(),
            this.salesEmployees(),
            this.financeEmployees(),
            this.marketingEmployees()
          ],

          backgroundColor: [
            '#3b82f6',
            '#22c55e',
            '#f97316',
            '#a855f7',
            '#ec4899'
          ],

          borderWidth: 2,
          borderColor: '#ffffff'
        }
      ]
    };
  }
  //   logout() {
  //   this.auth.logout();
  //   this.router.navigate(['/login']);
  // }
}
