import { Injectable } from '@angular/core';

const TOKEN = 'rms_token';
const USER = 'rms_user';

@Injectable({
  providedIn: 'root'
})
export class UserStorageService {

  constructor() { }

  // ================= SAVE TOKEN =================

  public saveToken(token: string): void {

    window.localStorage.removeItem(TOKEN);

    window.localStorage.setItem(TOKEN, token);
  }

  // ================= GET TOKEN =================

  static getToken(): string | null {

    return localStorage.getItem(TOKEN);
  }

  // ================= SAVE USER =================

  public saveUser(user: any): void {

    window.localStorage.removeItem(USER);

    window.localStorage.setItem(
      USER,
      JSON.stringify(user)
    );
  }

  // ================= GET USER =================

  static getUser(): any {

    const user = localStorage.getItem(USER);

    return user ? JSON.parse(user) : null;
  }

  // ================= GET USER ID =================

  static getUserId(): string {

    const user = this.getUser();

    if (user == null) {
      return '';
    }

    return user.userId;
  }

  // ================= GET USER ROLE =================

  static getUserRole(): string {

    const user = this.getUser();

    if (!user || !user.role) {
      return '';
    }

    return user.role.toUpperCase().trim();
  }

  // ================= CUSTOMER LOGIN CHECK =================

  static isCustomerLoggedIn(): boolean {

    if (this.getToken() === null) {
      return false;
    }

    return this.getUserRole() === 'CUSTOMER';
  }

  // ================= OWNER LOGIN CHECK =================

  static isOwnerLoggedIn(): boolean {

    if (this.getToken() === null) {
      return false;
    }

    return this.getUserRole() === 'OWNER';
  }

  // ================= LOGOUT =================

  static signOut(): void {

    window.localStorage.removeItem(TOKEN);

    window.localStorage.removeItem(USER);
  }
}