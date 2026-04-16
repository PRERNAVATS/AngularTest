import { Component } from '@angular/core';
import { EmpService } from '../emp.service';
import { Emp } from '../emp';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-view-employee',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './view-employee.component.html',
  styleUrl: './view-employee.component.css'
})
export class ViewEmployeeComponent {

  employees: Emp[] = [];

  constructor(private service: EmpService) {
    this.employees = this.service.getEmployees();
  }
}
