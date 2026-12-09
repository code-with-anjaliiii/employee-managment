export interface Employee {
  employeeId: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  joiningDate: string;
  department: string;
  designation: string;
  employmentType: string;
  status: 'Active' | 'Inactive';
  salary: number;
  address: string;
}
