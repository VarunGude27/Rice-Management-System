import { Component, OnInit } from '@angular/core';

import {
  NavigationEnd,
  Router
} from '@angular/router';

import { UserStorageService }
from './basic/service/storage/user-storage.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {

  title = 'Project-RMS';

  isCustomerLoggedIn: boolean = false;
  isOwnerLoggedIn: boolean = false;

  constructor(
    private router: Router
  ) {

    // Update navbar whenever route changes
    this.router.events.subscribe(event => {

      if (event instanceof NavigationEnd) {

        this.updateLoginStatus();

      }

    });

  }

  ngOnInit(): void {

    this.updateLoginStatus();

  }

  // ================= CHECK LOGIN STATUS =================

  updateLoginStatus(): void {

    this.isCustomerLoggedIn =
      UserStorageService.isCustomerLoggedIn();

    this.isOwnerLoggedIn =
      UserStorageService.isOwnerLoggedIn();

  }

  // ================= LOGOUT =================

  logout(): void {

    UserStorageService.signOut();

    this.isCustomerLoggedIn = false;
    this.isOwnerLoggedIn = false;

    this.router.navigateByUrl('/login');

  }

}