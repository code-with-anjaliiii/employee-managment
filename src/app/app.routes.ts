import { Routes } from '@angular/router';
import { Login } from './auth/login/login';
import { AdminLayout } from './layouts/admin-layout/admin-layout';
import { Dashboard } from './layouts/dashboard/dashboard';
import { Employees } from './layouts/employees/employees';
import { Signup } from './auth/signup/signup';
import { Forgot } from './auth/forgot/forgot';
import { UserLayout } from './user/user-layout/user-layout';
import { UserDashboard } from './user/user-dashboard/user-dashboard';
import { MyProfile } from './user/my-profile/my-profile';
import { Attendence as AdminAttendence } from './layouts/attendence/attendence';

import { Attendence as UserAttendence } from './user/attendence/attendence';


export const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },
  {
    path: 'login',
    component: Login
  },

  {
    path: 'signup',
    component: Signup
  },
  {
    path: 'forgot',
    component: Forgot
  },
  {
    path: '',
    component: AdminLayout,
    children: [
      { path: 'dashboard', component: Dashboard },
      { path: 'employees', component: Employees },
      { path: 'attendence', component: AdminAttendence }
    ]
  },

  {
    path: 'user',
    component: UserLayout,
    children: [
      {
        path: 'dashboard',
        component: UserDashboard
      },
      {
        path: 'my-profile',
        component: MyProfile
      },
      {
        path: 'attendence',
        component: UserAttendence
      }
    ]
  }
];