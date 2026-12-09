export interface Attendance {
  employeeId: string;
  date: string;
  firstName: string;
  lastName: string;
  department: string;
  designation: string;
  status: string;
  checkIn?: string;
  checkOut?: string;
  
}
