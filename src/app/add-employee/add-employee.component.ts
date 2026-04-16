import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { EmpService } from '../emp.service';
import { Emp } from '../emp';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-add-employee',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './add-employee.component.html',
  styleUrl: './add-employee.component.css'
})
export class AddEmployeeComponent {

  emp: Emp = new Emp();
  message: string = '';

  constructor(private service: EmpService) {}

  addEmp(form: any) {
  this.message = this.service.addEmployee(this.emp);

  if (this.message === "Added Successfully") {
    this.emp = new Emp(); 
    form.reset();
  }
}
}
