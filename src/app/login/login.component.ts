import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../auth.service';
import { ApiService } from '../_services/api.service';
import { EncrDecrService } from '../_services/encode.decode.service';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})

export class LoginComponent {
  error: string = '';
  errorMsg: boolean;

  redirect: string;

  buttonText: string = "Login";
  passwordButtonText: string = "Change";
  processing: boolean = false;

  success: string;
  successMsg: boolean;

  loginForm = this.fb.group({
    username: ['', Validators.required],
    password: ['', Validators.required],
  });
  
  get newPassword() { return this.loginForm.get('newPassword'); }
  get confirmPassword() { return this.loginForm.get('confirmPassword'); }

  constructor(
    private fb: FormBuilder, 
    private apiService: ApiService,
    private EncrDecr: EncrDecrService,
    private router: Router, 
    private auth: AuthService
  ) {}

  onSubmit() {
    if(this.loginForm.invalid) {
      return;
    }

    this.login(this.loginForm.value.username, this.loginForm.value.password);
  }


  getRandomString(length) {
    var randomChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    var result = '';
    for ( var i = 0; i < length; i++ ) {
        result += randomChars.charAt(Math.floor(Math.random() * randomChars.length));
    }
    return result;
  }
  
  login(username: string, password: string) {
    this.buttonText = "Logging In";
    this.processing = true;

    this.apiService.login(username, password).subscribe(
      user => {
        if (user.success == true && user.data.accountStatus.activeAccount ) {
          
            let randKey = this.getRandomString(32);

            var currentTime = Math.floor((Date.now() / 1000) + (60 * 10));
            
            var keydata = {
              key: randKey,
              expire: currentTime.toString()
            }

            localStorage.setItem('key', btoa( JSON.stringify(keydata)) );
            localStorage.setItem('userData', this.EncrDecr.set(environment.localKey+randKey, JSON.stringify(user.data)));

            this.auth.redirectUrl = this.auth.redirectUrl ? this.auth.redirectUrl : '/';

            window.location.href = decodeURIComponent(this.auth.redirectUrl);
          
        } else {
          this.errorMsg = true;
          this.error = user.error.message;
          this.buttonText = "Login";
          this.processing = false;
        }
      }
    );
  }
}
