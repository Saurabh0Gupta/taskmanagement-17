import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { provideNativeDateAdapter } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { TaskService } from '../../MyService/task.service';
import { HeaderComponent } from "../header/header.component";

@Component({
  selector: 'app-add-task',
  standalone: true,
  imports: [MatInputModule, ReactiveFormsModule, HeaderComponent, CommonModule, MatSelectModule, MatDatepickerModule],
  templateUrl: './add-task.component.html',
  styleUrl: './add-task.component.css',
  providers: [provideNativeDateAdapter()],
})
export class AddTaskComponent {
  taskForm: FormGroup;
  minDate = new Date();

  constructor(private fb: FormBuilder, private _taskService: TaskService) {
    this.taskForm = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(3)]],
      description: ['', Validators.required],
      status: ['Pending', Validators.required],
      dueDate: ['', Validators.required]
    });
  }

  onSubmitTask(): void {
    // if(this.taskForm.invalid){
    //   this.taskForm.markAllAsTouched();
    //   return;
    // }
    if (this.taskForm.valid) {
      console.log(this.taskForm.value, "Task");
      this._taskService.CreateTask(this.taskForm.value).subscribe((res) => {
        console.log(res);
        this.taskForm.reset();
      })
    }
    else {
      this.taskForm.markAllAsTouched();
      console.log("Form is invalid");
    }
  }

}
