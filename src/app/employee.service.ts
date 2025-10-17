import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Employee {
  id:string;
  name: string;
  email: string;
  phone: string;
}

@Injectable({ providedIn: 'root' })
export class EmployeeService {
  private baseUrl = 'https://localhost:7030/api/employees';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Employee[]> {
    return this.http.get<Employee[]>(this.baseUrl);
  }

  add(emp:Partial<Employee>): Observable<Employee> {
    return this.http.post<Employee>(this.baseUrl, emp);
  }

  update(id: string, employee: Employee): Observable<any> {
    return this.http.put(`${this.baseUrl}/${id}`, employee);
  }

  delete(id: string): Observable<any> {
    return this.http.delete(`${this.baseUrl}/${id}`);
  }
}
