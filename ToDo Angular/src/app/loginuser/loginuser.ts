import { HttpClient } from '@angular/common/http';
import { Text } from '@angular/compiler';
import { Component } from '@angular/core';
import { FormControl, FormGroup, ɵInternalFormsSharedModule, ReactiveFormsModule } from '@angular/forms';
import { AuthService } from '../services/auth-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-loginuser',
  imports: [ɵInternalFormsSharedModule, ReactiveFormsModule],
  templateUrl: './loginuser.html',
  styleUrl: './loginuser.css',
})
export class Loginuser {

  constructor(private http : HttpClient, private auth: AuthService, private router: Router){}

  LoginForm = new FormGroup(
    {
      id: new FormControl(0),
      username: new FormControl(''),
      password: new FormControl(''),
      role: new FormControl(null)
    }
  );

  OnSubmit()
  {
      this.http.post('https://localhost:7180/login-user/', this.LoginForm.value, {responseType: 'text'}).subscribe(
        {
          next: (token: string)=>
          {
              this.auth.setToken(token);
              console.log("LogedIn!");
              this.router.navigate(['/showallnotes'])

          },
          error: (res) =>{
              console.error(res.error)
          }
        }
      );
  }

}
