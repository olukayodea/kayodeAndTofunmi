import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ApiService } from '../_services/api.service';
import { NotificationService } from '../_services/notification.service';
import { AuthService } from '../auth.service';
import { phoneNumberValidator } from '../_services/validators';

@Component({
  selector: 'app-new',
  templateUrl: './new.component.html',
  styleUrl: './new.component.css'
})

export class NewComponent {
  buttonText: string = "Add Guest";
  bulkButtonText: string = "Upload CSV";

  processing: boolean = false;
  edit: boolean = false;
  submit: boolean = true;

  csvHeaders: string[] = [];
  csvData: any[] = [];

  dataForm = this.fb.group({
    ref: [""],
    name: ["", Validators.required],
    email: ["", [Validators.email]],
    extras: [0, [Validators.required, Validators.min(0)]],
    phone: ["", [Validators.required, phoneNumberValidator]],
    nickname: [""]
  }, {});
  
  get ref() { return this.dataForm.get('ref'); }
  get name() { return this.dataForm.get('name'); }
  get email() { return this.dataForm.get('email'); }
  get phone() { return this.dataForm.get('phone'); }
  get nickname() { return this.dataForm.get('nickname'); }
  get extras() { return this.dataForm.get('extras'); }


  constructor(
    private fb: FormBuilder,
    private activatedRoute: ActivatedRoute,
    private notifyService: NotificationService,
    private router: Router,

    private auth: AuthService,
    private apiService: ApiService,
  ) {}

  onCreate() {
    var data: object = {
      name: this.dataForm.value.name,
      email: this.dataForm.value.email,
      phone: this.dataForm.value.phone.replace(/\D/g, ''),
      nickname: this.dataForm.value.nickname,
      extras: this.dataForm.value.extras
    };
    
    this.createGuestList([data]);
  }

  uploadCsvData() {
    this.processing = true;
    this.bulkButtonText = "Saving Changes...";

    let dataList: object[] = [];

    for (let row of this.csvData) {
      var data: object = {
        name: row['Full Name'],
        email: row['email'],
        phone: row['phone'],
        nickname: row['Nickname'],
        extras: row['extras'],
      };
      dataList.push(data);
    }
    this.createGuestList(dataList);
  }

  createGuestList( data ) {
    this.processing = true;

    this.buttonText = "Saving Changes...";

    console.log(data);

    this.apiService.createGuest(data).subscribe(
      response => {
        this.processing = false;
        this.buttonText = "Add Guest";

        if (response.success === true) {
          this.notifyService.showSuccess(response.record.done + " Guest(s) added successfully", "Success");
          this.router.navigate(['/']);
        } else {
          this.notifyService.showError("Error saving " + response.record.error + " record(s)", "Error");
        }
      })
  }

  formatPhoneNumber(form: FormGroup, controlName: string): void {
    const input = form.get(controlName).value as string;
    const cleaned = input.replace(/\D+/g, ''); // Remove non-digit characters
    const match = cleaned.match(/^(\d{1,3})(\d{3})(\d{3})(\d{4})$/);

    if (match) {
      form.get(controlName).setValue(
        `+${match[1]} (${match[2]}) ${match[3]} ${match[4]}`
      );
    }
  }
  errorMessage = '';

  // ✅ expected headers (case-sensitive)
  readonly expectedHeaders = ['Full Name', 'Nickname', 'phone', 'email', 'extras'];

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;

    this.errorMessage = '';
    this.csvData = [];
    this.csvHeaders = [];

    const reader = new FileReader();
    reader.onload = (e) => {
      const text = e.target?.result as string;
      this.parseCSV(text);
    };
    reader.readAsText(file);
  }

  private parseCSV(csvText: string): void {
    const lines = csvText.split('\n').map(line => line.trim()).filter(line => line);
    const headers = lines[0].split(',').map(h => h.trim());

    // ✅ 1. Validate headers
    if (!this.validateHeaders(headers)) {
      this.errorMessage = `Invalid CSV headers. Expected: ${this.expectedHeaders.join(', ')}`;
      return;
    }

    // ✅ 2. Parse rows
    const data = lines.slice(1).map(line => {
      const values = line.split(',').map(v => v.trim());
      const row: any = {};
      headers.forEach((header, index) => {
        let value = values[index];

        row[header] = value;
      });

      row.isValid = this.validateRow(row);
      if (!row.isValid) {
        this.submit = false;
      }
      return row;
    });

    this.csvHeaders = headers;
    this.csvData = data;
  }

  private validateHeaders(headers: string[]): boolean {
    if (headers.length !== this.expectedHeaders.length) return false;
    return this.expectedHeaders.every((expected, i) => headers[i] === expected);
  }

  private validateRow(row: any): boolean {
    const emailValid = this.isValidEmail(row.email);
    const phoneValid = this.isValidPhone(row.phone);
    return emailValid && phoneValid;
  }

  private isValidEmail(email: string): boolean {
    if (!email) return true; // Allow empty emails
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  private isValidPhone(phone: string): boolean {
    const cleaned = phone.replace(/\D/g, '');
    return cleaned.length > 10 && cleaned.length <= 15;
  }
}
