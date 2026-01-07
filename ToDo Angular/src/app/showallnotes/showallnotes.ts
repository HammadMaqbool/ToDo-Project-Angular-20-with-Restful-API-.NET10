import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, OnInit, signal } from '@angular/core';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-showallnotes',

  imports: [CommonModule, RouterLink],
  templateUrl: './showallnotes.html',
  styleUrl: './showallnotes.css',
})
export class Showallnotes implements OnInit{

  apiendpoint = "https://localhost:7180/api/ToDo/GetToDoItems";
  apiDeleteEndPoint = "https://localhost:7180/api/ToDo/DeleteItem/";
  ListOfNotes  = signal<any[]>([])
  IdOfNote : number = 0;

  constructor(private http: HttpClient)
  {}

  ngOnInit(): void {
    console.log("In ngOnInit method. . . ")
    this.getAllNotes();
  }

  getAllNotes() : void
  { 
    this.http.get<any[]>(this.apiendpoint).subscribe(
      {
        next: (res)=>
        {
          console.log("Into the next of getAllNotes"+res[0].title)
          this.ListOfNotes.set(res)
        },
        error: (res) =>
        {
          console.log("Can not fetch data: "+res);
        }
      }
    );
  }

  GetRecordId(id : number) : void{
      this.IdOfNote = id; 
  }

  DeleteNote() : void{
      this.http.delete(`${this.apiDeleteEndPoint}${this.IdOfNote}`).subscribe(
        {
          next: (res)=>
          {
            console.log("Record Deleted");
            this.getAllNotes();
          }, 
          error:(res)=>
          {
            console.log("There is some issue "+res);
          }
        }
      );
  }

  }
  
