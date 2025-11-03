import { Component, OnInit } from '@angular/core';
import { Location } from '@angular/common';
import * as QRCode from 'qrcode';
import { environment } from 'src/environments/environment';
import { GuestsData } from '../_models/guests';
import { ActivatedRoute, Params, Router } from '@angular/router';
import { ApiService } from '../_services/api.service';
import { NotificationService } from '../_services/notification.service';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-invite',
  templateUrl: './invite.component.html',
  styleUrl: './invite.component.css'
})

export class InviteComponent implements OnInit {
  routeParams: Params;
  queryParams: Params;
  
  processing: boolean = false;
  loading: boolean = true;

  guestData:GuestsData;

  qrCodeDataUrl: string | null = null;
  inviteCode: number; 

  guestInfo: string = "alone";

  constructor(
    private location: Location,
    private apiService: ApiService,
    private router: Router, 
    private notifyService: NotificationService,
    private activatedRoute: ActivatedRoute,
  ) {
    this.getRouteParams();
  }
  hasRSVPed = false;

  submitRSVP() {
    // Example: Save to backend or local storage
    localStorage.setItem('rsvpDone', 'true');
    this.hasRSVPed = true;
    alert('Thank you for your RSVP! 🎉');
  }

  async ngOnInit(): Promise<void> {
    
    if (this.routeParams['code'] !== undefined) {
      this.inviteCode = this.routeParams['code'];
      this.getGuest();

      const weddingUrl = environment.baseURL + '/validate/' + this.inviteCode; // Replace with your actual wedding URL
      this.qrCodeDataUrl = await QRCode.toDataURL(weddingUrl, {
        errorCorrectionLevel: 'H',
        width: 200
      });
    } else {
      this.notifyService.showError("Invalid Invite", "Error")
      this.router.navigate(['/details']);
    }
    this.hasRSVPed = localStorage.getItem('rsvpDone') === 'true';
  }

  getGuest() {
    this.loading = true;

    this.apiService.getGuestPublic(this.inviteCode).subscribe(
      data => {
        this.loading = false
        if (data.success == true) {
          this.guestData = data.data;
          if (this.guestData.extras > 0) {
            this.guestInfo = "and " + this.guestData.extras + " other guest" + (this.guestData.extras > 1 ? "s" : "");
          } 
        } else {
          this.notifyService.showError(data.error.message, "Error")
          this.router.navigate(['/details']);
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
