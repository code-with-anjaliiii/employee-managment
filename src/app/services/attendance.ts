import { Injectable } from '@angular/core';
import { Attendance } from '../models/attendance';

@Injectable({
    providedIn: 'root'
})
export class AttendanceService {

    // Save attendance
    saveAttendance(data: Attendance[]) {
        localStorage.setItem('attendance', JSON.stringify(data));
    }

    // Get attendance
    getAttendance(): Attendance[] {
        const data = localStorage.getItem('attendance');
        return data ? JSON.parse(data) : [];
    }
}