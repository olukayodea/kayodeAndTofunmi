import { CountryData } from "./country";
import { CurrencyData } from "./currency";
import { AccountStatus, Counts, Error } from './data';

export class Admin {
    success: true|false;
    results: string;
    error: Error;
    counts: Counts
    data: AdminData[] = [];
}

export class OneAdmin {
  success: true|false;
  error: Error;
  results: string;
  data: AdminData;
}

export class AdminData {
    ref: number;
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

export class AdminCountry {
    ref: number;
    title: string;
    iso: string;
    currency: CurrencyData;
    minPayment: number;

    constructor() {
        this.currency = new CurrencyData();
    }
}

export class AAdminMiniData {
    userId: number;
    firstName: string;
    lastName: string;
}

export class AdminRight {
    success: true|false;
    results: string;
    error: Error;
    data: AdminRightData[] = [];
}

export class AdminRightData {
    ref: number;
    adminType: string;
    adminLevel: number;
    mainPage: string;
    read: boolean;
    write: boolean;
    modify: boolean;
    super: boolean;
    pages: string[];
    countryList: CountryListData[] = [];
    createdBy: AAdminMiniData;
    lastModifiedBy: AAdminMiniData;
    created: string;
    lastModified: string;

    constructor() {
        this.createdBy = new AAdminMiniData();
        this.lastModifiedBy = new AAdminMiniData();
    }
}

export class CountryListData {
    iso: string;
    name: string;
}

export class AllowedRightData {
    success: boolean;
    results: string;
    data: {
        country: CountryData[];
        pages: string[];
    };
}