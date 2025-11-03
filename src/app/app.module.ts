import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { LoginComponent } from './login/login.component';
import { InviteComponent } from './invite/invite.component';
import { HttpClientModule } from '@angular/common/http';
import { ToastrModule } from 'ngx-toastr';
import { GuestListComponent } from './guest-list/guest-list.component';
import { ZXingScannerModule } from '@zxing/ngx-scanner';
import { ValidateComponent } from './validate/validate.component';
import { NavBarComponent } from './nav-bar/nav-bar.component';
import { SeatMapComponent } from './seat-map/seat-map.component';
import { DragDropModule } from '@angular/cdk/drag-drop';
import { PaginationComponent } from './pagination/pagination.component';
import { NewComponent } from './new/new.component';

@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    InviteComponent,
    GuestListComponent,
    ValidateComponent,
    NewComponent,
    NavBarComponent,
    SeatMapComponent,
    PaginationComponent
  ],
  imports: [
    BrowserModule,
    DragDropModule,
    AppRoutingModule,
    FormsModule,
    HttpClientModule,
    ToastrModule.forRoot(),
    ReactiveFormsModule,
    ZXingScannerModule
  ],
  providers: [
    provideAnimationsAsync()
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
