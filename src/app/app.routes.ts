import { Routes } from '@angular/router';
import { AddEmployeeComponent } from './add-employee/add-employee.component';
import { ViewEmployeeComponent } from './view-employee/view-employee.component';

export const routes: Routes = [
    {path:'add', component:AddEmployeeComponent},
    {path:'viewall', component:ViewEmployeeComponent},
];
