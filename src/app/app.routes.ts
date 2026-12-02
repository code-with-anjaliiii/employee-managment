import { Routes } from '@angular/router';
import { EmployeeComponent } from './employees/employees';
import { DashboardComponent } from './dashboard/dashboard';
import { Attendence } from './attendence/attendence';
import { EmployeeProfileComponent } from './employee-profile/employee-profile';

export const routes: Routes = [
  {path: '', redirectTo: 'dashboard', pathMatch: 'full'},
    {path: 'dashboard', component: DashboardComponent},
 {path: 'employees', component: EmployeeComponent},
 {path: 'attendence', component: Attendence},
 {path: 'employee-profile/:id', component: EmployeeProfileComponent}
 
];