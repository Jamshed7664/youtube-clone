import { Component } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';
import { RouterOutlet } from '@angular/router';
import { NgIf } from '@angular/common';                   // IMPORTANT
import { TopBarComponent } from '../components/top-bar/top-bar.component';
import { SideNavComponent } from '../components/side-nav/side-nav.component';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [
    RouterOutlet,
    NgIf,                                                 // IMPORTANT
    TopBarComponent,
    SideNavComponent
  ],
  templateUrl: './layout.component.html',
  styleUrls: ['./layout.component.css']
})
export class LayoutComponent {
  isSideNavCollapsed = false;
  hideSideNav = false;
  showSideNavOverlay = false;

  constructor(private router: Router) {
    this.router.events
      .pipe(filter(e => e instanceof NavigationEnd))
      .subscribe((e: any) => {
        const url: string = e.urlAfterRedirects || e.url || '';
        this.hideSideNav = url.startsWith('/watch');
        this.showSideNavOverlay = false;
      });
  }

  toggleSideNav() {
    if (this.hideSideNav) {
      this.showSideNavOverlay = !this.showSideNavOverlay;
    } else {
      this.isSideNavCollapsed = !this.isSideNavCollapsed;
    }
  }
}
