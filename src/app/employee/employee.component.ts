import { Component, inject } from '@angular/core';
import { EmployeeService } from '../shared/employee.service';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { EmpfilterPipe } from '../shared/pipe/empfilter-pipe';

@Component({
  selector: 'app-vehicle',
  imports: [ReactiveFormsModule, EmpfilterPipe],
  templateUrl: './employee.component.html',
  styleUrl: './employee.component.scss',
})
export class EmployeeComponent {

  employeeService = inject(EmployeeService);
  builder = inject(FormBuilder)
  employees: any;
  employeeForm = this.builder.group({
    id: [''],
    name: [''],
    city: [''],
    salary: ['']
  });

  ngOnInit() {
    this.employees = this.employeeService.getEmployees();
  }



}
