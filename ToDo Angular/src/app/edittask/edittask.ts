import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ɵInternalFormsSharedModule, ReactiveFormsModule } from '@angular/forms';
import { Title } from '@angular/platform-browser';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-edittask',
  imports: [ɵInternalFormsSharedModule, ReactiveFormsModule],
  templateUrl: './edittask.html',
  styleUrl: './edittask.css',
})
export class Edittask implements OnInit {


  ApiEndPointGetById = 'https://localhost:7180/api/ToDo/GetItem/';
  ApiEndPointForUpdate = 'https://localhost:7180/api/ToDo/UpdateItem/'

  constructor(private route: ActivatedRoute, private http: HttpClient)
  {

  }

  taskId : Number = 0;

  EditTaskForm = new FormGroup(
    {
      title : new FormControl(''),
      details : new FormControl(''),
      isCompleted : new FormControl('')
    }
  );

  

  ngOnInit(): void {
      this.taskId = Number(this.route.snapshot.paramMap.get('id'));
      console.log(`Recieved Id is ${this.taskId}`)
      
      this.http.get<any>(`${this.ApiEndPointGetById}${this.taskId}`).subscribe(
        {
          next: (res)=>
          {
            const ResData = res;
            this.EditTaskForm.patchValue(ResData);
            console.log(`We are in Next`);
          },
          error: (res) =>
          {
            console.log(`Here is some error ${res}`);
          }
        }
      );
      
  }

  onSubmit() : void{
    console.log('Data updated succesfully')
    const formData = new FormData();
    formData.append('title', this.EditTaskForm.value.title ?? '' );
    formData.append('details', this.EditTaskForm.value.details ?? '');
    formData.append('isCompleted', this.EditTaskForm.value.isCompleted ?? '');

    this.http.put(`${this.ApiEndPointForUpdate}${this.taskId}`,formData).subscribe(
      {
        next : (res)=>
        {
          console.log('Data updated!');
          
        },
        error: (res) =>{
          console.log(`Error in updating Data ${res}`);
        }
      }
    );

  }

}
