import { Component } from '@angular/core';
import { Records } from '../records';

@Component({
  selector: 'app-employee',
  standalone: false,
  templateUrl: './employee.html',
  styleUrl: './employee.css',
  providers: [Records],
})
export class Employee {
  employee1: string[] = [];
  employee2: string[] = [];
  employee3: string[] = [];

  constructor(private service: Records) {}

  public getEmployee1() {
    this.employee1 = this.service.getInfo1();
  }

  public getEmployee2() {
    this.employee2 = this.service.getInfo2();
  }

  public getEmployee3() {
    this.employee3 = this.service.getInfo3();
  }
}
