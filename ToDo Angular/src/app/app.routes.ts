import { Routes } from '@angular/router';
import { Showallnotes } from './showallnotes/showallnotes';
import { Addtask } from './addtask/addtask';
import { Edittask } from './edittask/edittask';
import { Loginuser } from './loginuser/loginuser';
import { authGuard } from './services/auth-guard';

export const routes: Routes = [
    {path:'', redirectTo:'loginuser', pathMatch:'full'},
    {path:'addtask', component:Addtask, canActivate:[authGuard]},
    {path:'showallnotes', component:Showallnotes,canActivate:[authGuard]},
    {path:'loginuser', component:Loginuser},
    {path:'edittask/:id', component:Edittask,canActivate:[authGuard]},

];
