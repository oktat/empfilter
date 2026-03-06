import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'empfilter',
  standalone: true,
  pure: false
})
export class EmpfilterPipe implements PipeTransform {

  transform(employees: any[], filters: any): any[] {
    if (!employees || !filters) {
      return employees;
    }
    return employees.filter(emp => {
      return Object.keys(filters).every(key => {
        const filterValue = filters[key];
        const empValue = emp[key];
        
        if(filterValue === null || filterValue === undefined || filterValue === '') {
          return true;
        }

        if(typeof empValue === 'number') {
          return empValue.toString().includes(filterValue.toString());
        }
        if(typeof empValue === 'string') {
          return empValue.toLowerCase().includes(filterValue.toLowerCase());
        }
        return true;
      })
    });
  }

}
