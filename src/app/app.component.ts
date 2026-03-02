import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.component.html'
})
export class AppComponent {

  // Interpolation properties
  title: string = "Student Dashboard";
  studentName: string = "Jonald Alea";
  age: number = 25;

  // Object for interpolation
  student = {
    id: 20171948,
    course: "APPDEV1",
    year: 3,
    school: "University of the Baguio"
  };

  // Property binding values
  profileImage: string = "https://via.placeholder.com/150";
  textColor: string = "white";
  isActive: boolean = true;

}