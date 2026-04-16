import { Injectable } from '@angular/core';
import { Emp } from './emp';

@Injectable({
  providedIn: 'root'
})
export class EmpService {

  empList: Emp[] = [
    { empId: 1, empName: 'rahul', sal: 50000, doj: '2022-01-01' },
    { empId: 2, empName: 'neha', sal: 60000, doj: '2021-02-02' },
    { empId: 3, empName: 'amit', sal: 45000, doj: '2020-03-03' },
    { empId: 4, empName: 'priya', sal: 70000, doj: '2019-04-04' },
    { empId: 5, empName: 'rohit', sal: 55000, doj: '2023-05-05' }
  ];

  getEmployees() {
    return this.empList;
  }

  addEmployee(emp: Emp): string {
    let exists = this.empList.find(e => e.empId === emp.empId);
    if (exists) return "Id Already exists";

    this.empList.push(emp);
    return "Added Successfully";
  }
}
