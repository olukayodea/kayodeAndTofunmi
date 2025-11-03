import { Component, OnInit } from '@angular/core';
import { CdkDragDrop, moveItemInArray, transferArrayItem } from '@angular/cdk/drag-drop';
import { ApiService } from '../_services/api.service'; // ✅ adjust path as needed

interface Guest {
  id: number;
  name: string;
}

interface Table {
  id: number;
  name: string;
  guests: Guest[];
}

@Component({
  selector: 'app-seat-map',
  templateUrl: './seat-map.component.html',
  styleUrls: ['./seat-map.component.css']
})
export class SeatMapComponent implements OnInit {
  allGuests: Guest[] = [];
  tables: Table[] = [];
  maxSeatsPerTable = 10;
  loading = false;

  constructor(private api: ApiService) {}

  ngOnInit() {
    this.loadSeatingData();
  }

  /** ✅ Fetch data from API */
  loadSeatingData() {
    this.loading = true;
    this.api.getSeatingArrangement().subscribe({
      next: (response: any) => {
        this.loading = false;

        if (response.success && response.data) {
          this.allGuests = response.data.allGuests || [];
          this.tables = response.data.tables || [];
        } else {
          console.error('Unexpected response format:', response);
          alert('Failed to load seating data.');
        }
      },
      error: (err) => {
        this.loading = false;
        console.error('Error loading seating data', err);
        alert('Could not load seating data from server.');
      }
    });
  }

  /** ✅ Connected drop lists */
  get connectedDropLists(): string[] {
    const tableIds = this.tables.map(t => `table-${t.id}`);
    return ['guestList', ...tableIds];
  }

  /** ✅ Handle drag/drop logic */
  drop(event: CdkDragDrop<Guest[]>, table?: Table) {
    if (table && table.guests.length >= this.maxSeatsPerTable && event.previousContainer !== event.container) {
      alert(`This table already has ${this.maxSeatsPerTable} guests.`);
      return;
    }

    if (event.previousContainer === event.container) {
      moveItemInArray(event.container.data, event.previousIndex, event.currentIndex);
    } else {
      transferArrayItem(
        event.previousContainer.data,
        event.container.data,
        event.previousIndex,
        event.currentIndex
      );
    }

    this.saveDataToServer();
  }

  /** ✅ Save data to backend */
  saveDataToServer() {
    const payload = {
      allGuests: this.allGuests,
      tables: this.tables
    };

    console.log('Saving seating data:', payload);

    this.api.saveSeatingArrangement(payload).subscribe({
      next: (res: any) => {
        if (!res.success) {
          console.warn('Save failed:', res);
        }
      },
      error: (err) => {
        console.error('Error saving seating data:', err);
      }
    });
  }

  /** ✅ Reset seating data */
  resetSeating() {
    if (confirm('Clear all seat assignments?')) {
      this.tables.forEach(t => (t.guests = []));
      this.saveDataToServer();
    }
  }
}
