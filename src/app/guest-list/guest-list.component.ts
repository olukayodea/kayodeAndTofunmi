import { Component, OnInit } from '@angular/core';
import { AuthService } from '../auth.service';
import { ApiService } from '../_services/api.service';
import { GuestsData } from '../_models/guests';
import { Counts } from '../_models/data';
import { NotificationService } from '../_services/notification.service';
import { ActivatedRoute, Params, Router } from '@angular/router';
import { environment } from 'src/environments/environment';
import { debounceTime, Subject } from 'rxjs';

@Component({
  selector: 'app-guest-list',
  templateUrl: './guest-list.component.html',
  styleUrl: './guest-list.component.css'
})
export class GuestListComponent implements OnInit {
  routeParams: Params;
  queryParams: Params;

  searchText: string = '';
  private searchSubject = new Subject<string>();
  
  // userData: UserData;
  page: number = 1;
  count: Counts;
  guestList: GuestsData[] = [];

  loading: boolean = false;
  loadingUsers: boolean = false;
  showData: boolean = false;
  copied = false;


  pageUrl = this.router.url.slice(1);

  constructor(
    private auth: AuthService,
    private apiService: ApiService,
    private router: Router, 
    private notifyService: NotificationService,
    private activatedRoute: ActivatedRoute,
  ) {
    this.getRouteParams();
  }

  logout() {
    this.auth.logout();
  }

  ngOnInit(): void {
    if (this.queryParams['page'] !== undefined) {
      this.page = this.queryParams['page'];
    } else {
      this.page = 1;
    }

    // Debounce search input (optional but recommended)
    this.searchSubject.pipe(debounceTime(300)).subscribe((search) => {
      if (search.length >= 3 || search === '') {
        this.listUsers(this.page, search);
      }
    });

    this.listUsers(this.page);
  }

  /** Triggered while typing */
  onSearchInput() {
    this.searchSubject.next(this.searchText);
  }

  /** Triggered when clicking the Search button */
  onSearchClick() {
    this.listUsers(this.page, this.searchText);
  }

  clearSearch() {
    this.searchText = '';
    this.listUsers(this.page);
  }

  listUsers(page, search:string = "") {
    this.loadingUsers = true;
    this.showData = false;

    if (search.length >= 3) {
      this.apiService.searchGuestList(search, page).subscribe(
        data => {
          this.auth.isLoggedIn();
          this.loadingUsers = false
          if (data.success == true) {
            this.count = data.counts;
            this.guestList = data.data;
          } else {
            this.notifyService.showError(data.error.message, "Error")
          }
        }
      );
    } else if (search.length == 0) {
      this.apiService.getGuestList(page).subscribe(
        data => {
          this.auth.isLoggedIn();
          this.loadingUsers = false
          if (data.success == true) {
            this.count = data.counts;
            this.guestList = data.data;
          } else {
            this.notifyService.showError(data.error.message, "Error")
          }
        }
      );
    }
  }

  copyToClipboard(copy: string) {
    const value = environment.baseURL + "/invite/" + copy.toString();
    if (navigator.clipboard) {
      navigator.clipboard.writeText(value).then(() => {
        this.copied = true;
      }).catch(err => {
        console.error('Failed to copy: ', err);
      });
    } else {
      // Fallback for older browsers
      const textarea = document.createElement('textarea');
      textarea.value = value;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      this.copied = true;
    }
  }


  onQrScan(result: string) {
    if (result.startsWith('http')) {
      window.location.href = result;   // ✅ go to external website
    } else {
      this.searchText = result;        // fallback if not a link
    }
  }

  getRouteParams() {
    // Route parameters
    this.activatedRoute.params.subscribe( params => {
        this.routeParams = params;
    });

    // URL query parameters
    this.activatedRoute.queryParams.subscribe( params => {
        this.queryParams = params;
    });
  }
}
