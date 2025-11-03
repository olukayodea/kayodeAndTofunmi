import { Counts, Error } from './data';

export class Guests {
    success: true|false;
    results: string;
    error: Error;
    counts: Counts;
    data: GuestsData[] = [];
}

export class OneGust {
  success: true|false;
  error: Error;
  results: string;
  data: GuestsData;
}

export class GuestsData {
    ref: number;
    code: number;
    name: string;
    phone: string;
    email: string;
    extras: number;
    rsvp: number;
    checledIn: GuestCheckIn[];
    create_time: string;
    modify_time: string;
}

export class GuestCheckIn {
  ref: number;
  code: number;
  name: string;
  checked_in: string;
  table_name: string;
}