import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { EmployeeService, Employee } from '../employee.service';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-employee',
  standalone: true,
  imports: [CommonModule, FormsModule, MatCardModule, MatButtonModule, MatIconModule],
  template: `
    <mat-card class="dashboard-card">
      <mat-card-header>
        <mat-icon mat-card-avatar>people</mat-icon>
        <mat-card-title>Employee Management</mat-card-title>
        <mat-card-subtitle>CRUD Operations</mat-card-subtitle>
      </mat-card-header>
      <mat-card-content>

        <form (ngSubmit)="onSubmit()" class="mb-3">
          <input [(ngModel)]="employee.name" name="name" placeholder="Name" class="form-control mb-2" required>
          <input [(ngModel)]="employee.email" name="email" placeholder="Email" class="form-control mb-2" required>
          <input [(ngModel)]="employee.phone" name="phone" placeholder="Phone" class="form-control mb-2" required>

          <button type="submit" mat-raised-button color="accent" class="me-2">
            <mat-icon>person_add</mat-icon> {{ editing ? 'Update' : 'Add' }} Employee
          </button>
           
          <button *ngIf="editing" type="button" mat-stroked-button color="primary" (click)="cancelEdit()">Cancel</button>
        </form>

      
        <table class="table table-striped">
          <thead>
            <tr>
              <th>Name</th><th>Email</th><th>Phone</th><th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let emp of employees">
              <!-- <td>{{ emp.id }}</td> -->
              <td>{{ emp.name }}</td>
              <td>{{ emp.email }}</td>
              <td>{{ emp.phone }}</td>
              <td>
                <button mat-stroked-button color="primary" class="me-2" (click)="editEmployee(emp)">
                  <mat-icon>edit</mat-icon> Edit
                </button>
                <button mat-stroked-button color="warn" (click)="deleteEmployee(emp.id)">
                  <mat-icon>delete</mat-icon> Delete
                </button>
              </td>
            </tr>
          </tbody>
        </table>

      </mat-card-content>
    </mat-card>
  `
})
export class EmployeeComponent implements OnInit {
  employees: Employee[] = [];
  employee: Partial<Employee> = { name: '', email: '', phone: '' }; 
  editing = false;

  constructor(private empService: EmployeeService) {}

  ngOnInit() {
    this.loadEmployees();
  }

  loadEmployees() {
    this.empService.getAll().subscribe(data => this.employees = data);
  }

  onSubmit() {
    if (this.editing && this.employee.id) {
      // update emp
      this.empService.update(this.employee.id, this.employee as Employee).subscribe(() => {
        this.loadEmployees();
        this.cancelEdit();
      });
    } else {
      // add new emp
      const { id, ...empData } = this.employee;
      this.empService.add(empData).subscribe(() => {
        this.loadEmployees();
        this.employee = { name: '', email: '', phone: '' }; 
      });
    }
  }

  editEmployee(emp: Employee) {
    this.editing = true;
    this.employee = { ...emp }; 
  }

  cancelEdit() {
    this.editing = false;
    this.employee = { name: '', email: '', phone: '' }; 
  }

  deleteEmployee(id: string) {
    this.empService.delete(id).subscribe(() => this.loadEmployees());
  }
}
