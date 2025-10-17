import { Component, inject } from '@angular/core';
import { Breakpoints, BreakpointObserver } from '@angular/cdk/layout';
import { map } from 'rxjs/operators';
import { CommonModule } from '@angular/common';
import { MatGridListModule } from '@angular/material/grid-list';
import { MatMenuModule } from '@angular/material/menu';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { NavigationComponent } from '../navigation/navigation.component';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatListModule } from '@angular/material/list';
import { RouterLink } from '@angular/router';
import { QrGeneratorComponent } from '../qr-generator/qr-generator.component';
import { AuthService } from '../auth.service';
import { Router } from '@angular/router';
import { EmployeeComponent } from "../employee/employee.component";


@Component({
  selector: 'app-dashboard',
  standalone: true,
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss',
  imports: [MatGridListModule, MatMenuModule, MatIconModule, MatButtonModule, MatCardModule, MatSidenavModule, MatToolbarModule, MatIconModule, MatListModule, MatButtonModule, RouterLink, QrGeneratorComponent, CommonModule, EmployeeComponent]
})

export class DashboardComponent {
  totalEmployees = 120;
  todayPresent = 95;
  maleEmployees = 70;
  femaleEmployees = 50;
  onLeave=12;

  username: string | null = '';

  constructor(private auth: AuthService, private router: Router) {
    this.username = this.auth.getUsername();
  }

  logout() {
    this.auth.logout();
    this.router.navigate(['/login']);
  }

  showQrGenerator: boolean = false;

  toggleQrGenerator() {
    this.showQrGenerator = !this.showQrGenerator;
  }

  private breakpointObserver = inject(BreakpointObserver);


  cards = this.breakpointObserver.observe(Breakpoints.Handset).pipe(
    map(({ matches }) => {
      if (matches) {
        return [
          { title: 'Card 1', cols: 1, rows: 1 },
          { title: 'Card 2', cols: 1, rows: 1 },
          { title: 'Card 3', cols: 1, rows: 1 },
          { title: 'Card 4', cols: 1, rows: 1 }
        ];
      }

      return [
        { title: 'Card 1', cols: 2, rows: 1 },
        { title: 'Card 2', cols: 1, rows: 1 },
        { title: 'Card 3', cols: 1, rows: 2 },
        { title: 'Card 4', cols: 1, rows: 1 }
      ];
    })
  );
}
