import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { ValidateComponent } from './validate/validate.component';
import { AuthGuard } from './auth.guard';
import { InviteComponent } from './invite/invite.component';
import { GuestListComponent } from './guest-list/guest-list.component';
import { SeatMapComponent } from './seat-map/seat-map.component';
import { NewComponent } from './new/new.component';

const routes: Routes = [
  { path: "login", component: LoginComponent },
  // { path: "", component: GuestListComponent, canActivate: [AuthGuard]  },
  { path: "", component: GuestListComponent, canActivate: [AuthGuard]  },
  { path: "validate/:token", component: ValidateComponent, canActivate: [AuthGuard] },
  { path: "validate", component: ValidateComponent, canActivate: [AuthGuard] },
  { path: "seating", component: SeatMapComponent, canActivate: [AuthGuard] },
  { path: "new", component: NewComponent, canActivate: [AuthGuard] },
  { path: "invite/:code", component: InviteComponent },

  { path: "**", component: LoginComponent },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
