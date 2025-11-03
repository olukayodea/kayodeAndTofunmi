import { AdminCountry, AdminRightData } from './admin';
import { AccountStatus, Error } from './data';

export class User {
  success: true|false;
  error: Error;
  results: string;
  status: string;
  token: string;
  data: UserData;
}

export class UserData {
    ref: number;
    token: string;
    username: string;
    name: string;
    phone: string;
    email: string;
    country: AdminCountry;
    rights: AdminRightData;
    accountStatus: AccountStatus;
    created: string;
    lastModified: string;

    constructor() {
      this.country = new AdminCountry();
      this.rights = new AdminRightData();
      this.accountStatus = new AccountStatus();
    }
}

export class PasswordData {
  success: true|false;
  error: Error;
  results: string;
  message: string;
}