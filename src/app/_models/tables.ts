
export class Tables {
  success: true|false;
  error: Error;
  results: string;
  data: TablesData;
}

export class TablesData {
    allGuests: AllGuestData[] = [];
    tables: TableData[] = [];
}

export class AllGuestData {
    id: number;
    name: string;
}

export class TableData {
    id: number;
    name: string;
    guests: GuestData[] = [];
}

export class GuestData {
    id: number;
    name: string;
}