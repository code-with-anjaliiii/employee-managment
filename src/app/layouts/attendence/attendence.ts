import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { EmployeeService } from '../../services/employee';
import { AttendanceService } from '../../services/attendance';
import { Attendance } from '../../models/attendance';
import { Employee } from '../../models/employee';
import { CommonModule } from '@angular/common';
import { Shared } from '../../shared';
import { ChangeDetectorRef } from '@angular/core';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';


@Component({
  imports: [FormsModule, CommonModule],
  selector: 'app-attendence',
  styleUrl: './attendence.css',
  templateUrl: './attendence.html',
})
export class Attendence {
  employees: Employee[] = [];
  attendanceList: Attendance[] = [];

  selectedDate: string = new Date().toISOString().split('T')[0];

  //sorting
  searchName = '';

  constructor(
    private employeeService: EmployeeService,
    private attendanceService: AttendanceService,
    private sharedService: Shared,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit() {
    this.employees = this.employeeService.getEmployees();


    this.loadAttendance();
    //name sorting
    // this.attendanceList.sort((a, b) =>
    //   a.firstName.localeCompare(b.firstName)
    // );

    this.sharedService.filterValue.subscribe(value => {
      this.searchName = value;
      this.cdr.detectChanges();
    });
  }

  get filteredAttendence() {
    return this.attendanceList.filter(emp => (emp.firstName + ' ' + emp.lastName).toLowerCase()
      .includes(this.searchName.toLowerCase())
    );
  }

  // sortAttendanceList() {
  //   this.attendanceList.sort((a, b) =>
  //     a.firstName.localeCompare(b.firstName)
  //   );
  // }
  loadAttendance() {
    //service se save data lana 
    const allAttendance = this.attendanceService.getAttendance();

    this.attendanceList = this.employees.map(emp => {

      const existing = allAttendance.find(a =>
        a.employeeId === emp.employeeId &&
        a.date === this.selectedDate
      );

      return existing || {
        employeeId: emp.employeeId,
        date: this.selectedDate,
        firstName: emp.firstName,
        lastName: emp.lastName,
        department: emp.department,
        designation: emp.designation,
        status: '',
        checkIn: '',
        checkOut: ''
      };
    });

    //attendanceList sort
    this.sharedService.sortList(this.attendanceList);
  }

  // Mark attendance
  markAttendance(index: number, status: string) {
    this.attendanceList[index].status = status;
  }

  // Save Attendance
  saveAttendance() {
    // service se saved attendence le rha h
    const allAttendance = this.attendanceService.getAttendance();

    const otherDates = allAttendance.filter(a =>
      a.date !== this.selectedDate
    );

    const todayAttendance = this.attendanceList.filter(a =>
      a.status !== ''
    );

    this.attendanceService.saveAttendance([
      ...otherDates,
      ...todayAttendance
    ]);
    alert('Attendance saved successfully!');
  }

  presentAttendence() {
    return this.attendanceList.filter(a => a.status === 'Present').length;
  }

  absentAttendence() {
    return this.attendanceList.filter(a => a.status === 'Absent').length;
  }

  halfDay() {
    return this.attendanceList.filter(a => a.status === 'Half Day').length;
  }

  leaveDay() {
    return this.attendanceList.filter(a => a.status === 'Leave').length;
  }


  totalHours(checkIn?: string, checkOut?: string) {
    if (!checkIn || !checkOut) return '00:00';

    let diff = (new Date('1970-01-01T' + checkOut).getTime() -
      new Date('1970-01-01T' + checkIn).getTime()) / 60000;

    // night shift
    // if (diff < 0) diff += 1440;

    return `${Math.floor(diff / 60)}:${String(diff % 60).padStart(2, '0')}`;
  }


  downloadPDF(): void {
    // Report HTML element lena
    const element = document.getElementById('report');
    if (!element) {
      return;
    }
    // HTML ko image mein convert karna
    html2canvas(element, {
      scale: 2,
      windowWidth: element.scrollWidth,
      windowHeight: element.scrollHeight
    }).then(canvas => {

      // Canvas ko image mein convert karna
      const image = canvas.toDataURL('image/png');

      // PDF create karna
      const pdf = new jsPDF('p', 'mm', 'a4');

      const width = 190;
      const pageHeight = 250;

      // PDF Heading
      pdf.text('Attendence Report', 10, 10);

      // Dashboard image PDF mein add karna
      pdf.addImage(image, 'PNG', 10, 20, width, pageHeight);

      // PDF Download
      pdf.save('Attendence-Report.pdf');
    });
  }

  //multi page
  
  // downloadPDF(): void {
  //   const element = document.getElementById('report');

  //   if (!element) return;

  //   html2canvas(element, {
  //     scale: 2,
  //     useCORS: true,
  //     windowWidth: element.scrollWidth,
  //     windowHeight: element.scrollHeight
  //   }).then(canvas => {

  //     const pdf = new jsPDF('p', 'mm', 'a4');

  //     const imgWidth = 190;
  //     const pageHeight = 277;

  //     const imgHeight = (canvas.height * imgWidth) / canvas.width;

  //     let heightLeft = imgHeight;
  //     let position = 10;

  //     const image = canvas.toDataURL('image/png');

  //     pdf.addImage(image, 'PNG', 10, position, imgWidth, imgHeight);

  //     heightLeft -= pageHeight;

  //     while (heightLeft > 0) {
  //       position = heightLeft - imgHeight + 10;

  //       pdf.addPage();

  //       pdf.addImage(
  //         image,
  //         'PNG',
  //         10,
  //         position,
  //         imgWidth,
  //         imgHeight
  //       );

  //       heightLeft -= pageHeight;
  //     }

  //     pdf.save('Attendance-Report.pdf');
  //   });
  // }
}
