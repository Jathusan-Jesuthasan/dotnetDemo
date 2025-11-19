import { Routes } from '@angular/router';
import { StudentListComponent } from './students/student-list/student-list';
import { StudentFormComponent } from './students/student-form/student-form';

export const routes: Routes = [
  { path: '', redirectTo: 'students', pathMatch: 'full' },
  { path: 'students', component: StudentListComponent },
  { path: 'students/add', component: StudentFormComponent },
  { path: 'students/edit/:id', component: StudentFormComponent }
];
