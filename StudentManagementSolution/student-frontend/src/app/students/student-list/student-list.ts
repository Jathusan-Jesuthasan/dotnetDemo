import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { StudentService } from '../student.service';
import { Student } from '../student.model';

@Component({
  selector: 'app-student-list',
  standalone: true,
  imports: [CommonModule, RouterModule],   // 👈 important
  templateUrl: './student-list.html',
  styleUrl: './student-list.scss'
})
export class StudentListComponent implements OnInit {

  students: Student[] = [];

  constructor(private studentService: StudentService) {}

  ngOnInit(): void {
    this.loadStudents();
  }

  loadStudents() {
    this.studentService.getAll().subscribe({
      next: (data) => (this.students = data),
      error: (err) => console.error('Error loading students', err),
    });
  }

  deleteStudent(id: number) {
    this.studentService.delete(id).subscribe({
      next: () => this.loadStudents(),
      error: (err) => console.error('Error deleting student', err),
    });
  }
}
