import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-addtask',
  imports: [ReactiveFormsModule],
  templateUrl: './addtask.html',
  styleUrl: './addtask.css',
})
export class Addtask {
  
  constructor(private http: HttpClient){}

  AddTaskForm = new FormGroup(
    {
      title : new FormControl(''),
      details : new FormControl(''),
      isCompleted : new FormControl('')
    }
  );

  onSubmit() : void 
  {
   
    this.http.post('https://localhost:7180/api/ToDo/AddItems/', this.AddTaskForm.value).subscribe(
      {
        next: (res) =>
        {
          console.log("data saved successfully!")
        },

        error: (res)=>{
          console.log("Error Data not saved "+res);
        }
      }
    );

    
    
  }

}
