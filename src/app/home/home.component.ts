// src/app/home.component.ts
import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { RouterModule, Router } from '@angular/router';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterModule,CommonModule],
  templateUrl:'./home.component.html',
  styleUrl:'./home.component.scss'
})
export class HomeComponent implements OnInit {
  username: string | null = null;

  constructor(private auth: AuthService, private router: Router) {}

  ngOnInit() {
    this.username = this.auth.getUsername();
  }

  logout() {
    this.auth.logout();
    this.router.navigate(['/login']);
  }}
