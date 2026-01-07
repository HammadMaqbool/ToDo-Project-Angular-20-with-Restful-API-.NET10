import { Component } from '@angular/core';
import { RouteConfigLoadEnd, Router, RouterOutlet } from '@angular/router';
import { Sidebar } from "./sidebar/sidebar";
import { Showallnotes } from './showallnotes/showallnotes';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Sidebar,RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected title = 'ToDoProj';

  constructor(public router : Router ){}
 
}
