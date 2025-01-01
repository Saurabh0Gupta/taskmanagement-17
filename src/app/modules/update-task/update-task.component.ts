import { CommonModule } from '@angular/common';
import { Component , OnInit} from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { HeaderComponent } from "../header/header.component";
import {MatSelectModule} from '@angular/material/select';
import {MatDatepickerModule} from '@angular/material/datepicker';
import {provideNativeDateAdapter} from '@angular/material/core';
import { TaskService } from '../../MyService/task.service';
import { Subject, Subscription, debounceTime } from "rxjs";
import { ActivatedRoute } from '@angular/router';
import { Router } from '@angular/router';


@Component({
  selector: 'app-update-task',
  standalone: true,
  imports: [MatInputModule, ReactiveFormsModule, HeaderComponent,CommonModule, MatSelectModule,MatDatepickerModule],
  templateUrl: './update-task.component.html',
  styleUrl: './update-task.component.css',
  providers: [provideNativeDateAdapter()],
})


export class UpdateTaskComponent implements OnInit {
  taskId!: number; // Ensure this is initialized correctly
  taskForm!: FormGroup;

  constructor(
    private route: ActivatedRoute,
    private _taskService: TaskService,
    private fb: FormBuilder,
    private router: Router
  ) {

    this.taskForm = this.fb.group({
      id: [''],
      title: ['', Validators.required],
      description: ['', Validators.required],
      status: ['', Validators.required],
      dueDate: ['', Validators.required],
    });
  }

  ngOnInit(): void {
    
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.taskId = +id;
      console.log('Task ID:', this.taskId);
      // Fetch the task details using the ID
      this.fetchTaskDetails(this.taskId);
    } else {
      console.error('No Task ID found in the route');
    }
  }

  fetchTaskDetails(taskId: number): void {
    
    this._taskService.GetTaskById(taskId).subscribe({
      next: (res) => {
        if (res.data) {
          console.log('Fetched Task Details:', res.data);
          this.taskForm.patchValue({
            id: res.data.id,
            title: res.data.title,
            description: res.data.description,
            status: res.data.status,
            dueDate: res.data.dueDate,
          });
        } else {
          console.error('Task data not found');
        }
      },
      error: (err) => {
        console.error('Error fetching task details:', err);
      },
    });
  }

  onSubmitj(): void {
    if (this.taskForm.valid) {
      const updatedTask = this.taskForm.value;
      console.log('Submitting updated task:', updatedTask);

      this._taskService.UpdateTask(updatedTask).subscribe({
        next: (res) => {
          console.log('Task updated successfully:', res);
          alert("Task Updated Successfully")
          this.router.navigate(['viewTask/']);
        },
        error: (err) => {
          console.error('Error updating task:', err);
        },
      });
      this.taskForm.reset();
    } else {
      console.error('Form is invalid:', this.taskForm.errors);
    }
  }
}
