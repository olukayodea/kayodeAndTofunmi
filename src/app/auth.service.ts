import { Injectable } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ApiService } from './_services/api.service';
import { UserData } from './_models/users';
import { EncrDecrService } from './_services/encode.decode.service';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  public loggedIn = false;
  public redirectUrl: string | null = null;

  constructor(
    private router: Router,
    private apiService: ApiService,
    private EncrDecr: EncrDecrService,
  ) {}

  isLoggedIn(): boolean {
    return this.loggedIn;
  }

  logout(): void {
    this.loggedIn = false;
    this.redirectUrl = null;

    let userData = localStorage.getItem('userData');
    let keydata = JSON.parse(atob(localStorage.getItem('key')));    
    var data: UserData = JSON.parse(this.EncrDecr.get(environment.localKey + keydata.key, userData));
    var token = data.token;
    this.apiService.logout(token)
    
    localStorage.clear();

    this.router.navigate(['/login']);
 
  }
}
