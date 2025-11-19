import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { StudentService } from '../student.service';
import { Student } from '../student.model';

@Component({
  selector: 'app-student-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './student-form.html',
  styleUrl: './student-form.scss'
})
export class StudentFormComponent implements OnInit {

  title = 'Add Student';
  student: Student = {
    id: 0,
    name: '',
    age: 0,
    email: ''
  };

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private studentService: StudentService
  ) {}

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');

    if (idParam) {
      // Edit mode
      this.title = 'Edit Student';
      const id = Number(idParam);

      this.studentService.getById(id).subscribe({
        next: data => this.student = data,
        error: err => console.error('Error loading student', err)
      });
    }
  }

  save() {
    if (!this.student.id || this.student.id === 0) {
      // CREATE
      this.studentService.create(this.student).subscribe({
        next: () => this.router.navigate(['/students']),
        error: err => console.error('Error creating student', err)
      });
    } else {
      // UPDATE
      this.studentService.update(this.student.id, this.student).subscribe({
        next: () => this.router.navigate(['/students']),
        error: err => console.error('Error updating student', err)
      });
    }
  }

  cancel() {
    this.router.navigate(['/students']);
  }
}
