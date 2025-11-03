import { Component, OnInit } from '@angular/core';
import { Location } from '@angular/common';
import { GuestsData } from '../_models/guests';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute, Params, Router } from '@angular/router';
import { ApiService } from '../_services/api.service';
import { EncrDecrService } from '../_services/encode.decode.service';
import { AuthService } from '../auth.service';
import { NotificationService } from '../_services/notification.service';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-validate',
  templateUrl: './validate.component.html',
  styleUrl: './validate.component.css'
})
export class ValidateComponent implements OnInit  {
  routeParams: Params;
  queryParams: Params;
  
  processing: boolean = false;
  loading: boolean = true;

  weddingUrl: string;

  guestRef: number;

  guestData:GuestsData;

  constructor(
    private location: Location,
    private apiService: ApiService,
    private auth: AuthService,
    private notifyService: NotificationService,
    private activatedRoute: ActivatedRoute,
  ) {
    this.getRouteParams();
  }

  goBack() {
    this.location.back();
  }


  ngOnInit(): void {
    if (this.routeParams['token'] !== undefined) {
      this.guestRef = this.routeParams['token'];
    } else {
      this.location.back();
      this.notifyService.showError("Invalid guest data", "Error");
    }
    this.getGuest();
  }

  checkinGuest(ref: number) {
    let data:Object = {
      ref: ref,
    }

    this.processing = true;

    this.apiService.checkinGuest(data).subscribe(
      user => {
        this.auth.isLoggedIn();
        this.processing = false
        if (user.success == true) {
          this.notifyService.showSuccess("Changes made to guest list successfully", "Guest List");
          this.ngOnInit();
        } else {
          this.notifyService.showError(user.error.message, "Error")
        }
      }
    );
  }


  getGuest() {
    this.loading = true;

    this.apiService.getGuest(this.guestRef).subscribe(
      data => {
        this.auth.isLoggedIn();
        this.loading = false
        if (data.success == true) {
          this.guestData = data.data;
          this.weddingUrl = environment.baseURL + '/invite/' + this.guestData.code; // Replace with your actual wedding URL

        } else {
          this.notifyService.showError(data.error.message, "Error")
        }
      }
    );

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
