
import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot, Router } from '@angular/router';
import { AuthService } from './auth.service';  // your session service

import { Observable } from 'rxjs';
import { UserData } from './_models/users';
import { environment } from 'src/environments/environment';
import { EncrDecrService } from './_services/encode.decode.service';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {

  constructor(
    private auth: AuthService,
    private router: Router,
    private EncrDecr: EncrDecrService
  ) {}

  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ): Observable<boolean> | Promise<boolean> | boolean {

    var url = this.router.url.slice(1);

    // Store the attempted URL for redirecting
    this.auth.redirectUrl = state.url;
    if (url === "") {
      localStorage.removeItem("route");
    } else {
      localStorage.setItem('route', url);
    }

    this.auth.loggedIn = false;
    
    if (localStorage.getItem('key') !== null) {
      let keydata = JSON.parse(atob(localStorage.getItem('key')));    
      var currentTime = Math.floor((Date.now() / 1000));
      
      if (keydata.expire > currentTime) {
        keydata.expire = (currentTime + (60 * 10)).toString(); // extend session by 10 minutes

        localStorage.setItem('key', btoa( JSON.stringify(keydata)) );

        this.auth.loggedIn = true;
        return true;
      }
    }

    this.router.navigate(['/login']);
    return false;
  }
}