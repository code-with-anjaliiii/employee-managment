export interface Attendance {
  employeeId: number;
  date: string;
  firstName: string;
  lastName: string;
  department: string;
  designation: string;
  status: string;
  checkIn?: string;
  checkOut?: string;
  
}
