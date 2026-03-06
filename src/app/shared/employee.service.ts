import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class EmployeeService {
  
  employees = [
    { id: 1, name: 'Szabó János', city: "Szeged", salary: 395 },
    { id: 2, name: 'Kiss József', city: "Pécs", salary: 392 },
    { id: 3, name: 'Erős István', city: "Szeged", salary: 398 },
    { id: 4, name: 'Petrik Lajos', city: "Szeged", salary: 398 },
    { id: 5, name: 'Font Elemér', city: "Pécs", salary: 392 },
    { id: 6, name: 'Sebők Péter', city: "Szeged", salary: 391 },
  ];

  getEmployees() {
    return this.employees;
  }
}
