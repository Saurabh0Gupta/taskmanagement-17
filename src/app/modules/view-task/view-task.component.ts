import {Component,OnInit} from '@angular/core';
import { CommonModule } from '@angular/common';
import {MatTableModule} from '@angular/material/table';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatSortModule } from '@angular/material/sort';
import { TaskSearchModel } from '../TaskSearchRequest';
import { TaskService } from '../../MyService/task.service';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatMenuModule } from '@angular/material/menu'; // Import for mat-menu
import { MatIconModule } from '@angular/material/icon';
import { Router } from '@angular/router';
import { HeaderComponent } from "../header/header.component";
import { every } from 'rxjs';
import { MatFormField } from '@angular/material/form-field';
import { FormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { Subject, Subscription, debounceTime } from "rxjs";
import { distinctUntilChanged } from 'rxjs';

interface Task {
  id: number;
  title: string;
  description:string;
  status: string;
  dueDate: Date;
  // Add other properties as needed
}

/**
 * @title Basic use of `<table mat-table>`
 */
@Component({
  selector: 'app-view-task',
  standalone: true,
  styleUrls: ['./view-task.component.css'],
  templateUrl: './view-task.component.html',
  imports: [MatTableModule, MatPaginatorModule, MatSortModule, CommonModule, MatPaginator,
    MatMenuModule,
    MatIconModule, HeaderComponent, FormsModule, MatFormField,MatInputModule],
})

export class ViewTaskComponent implements OnInit{

  dataSource = new MatTableDataSource<any>([])
  taskList:Task[]=[];
  taskSearchModel = new TaskSearchModel();
  isSortOrder = 1;
  isFilterColumn = "DueDate"
  searchText = "";
  isLoading = false;

  private searchTextSubject: Subject<string> = new Subject<string>();
  constructor(private _taskService: TaskService, private router: Router){

  }

  ngOnInit():void {
    this.searchTextSubject
    .pipe(
      debounceTime(1000), // Wait for 1 second after the user stops typing
      distinctUntilChanged() // Emit only if the current value is different from the previous value
    )
    .subscribe(() => {
      this.getTaskList(null, true); // Call the task list function
    });
    this.getTaskList(null);
  }
  getTaskList(event: any, isSearch: boolean = false){
    console.log(event);
    this.taskSearchModel.PageSize = event?.pageSize ? event.pageSize : this.taskSearchModel.PageSize;
    this.taskSearchModel.PageNumber = event?.pageIndex>=0 ? event.pageIndex+1 : this.taskSearchModel.PageNumber;
    console.log(event);

    if (event?.active) {
      // this.isFilterColumn = event?.active;
      console.log(event?.active);
      this.taskSearchModel.SortBy = event?.active;
      this.isSortOrder = event?.direction ? event.direction == "asc" ? 0 : 1 : 0;

    }
    else {
      this.taskSearchModel.SortBy = this.isFilterColumn;
      this.taskSearchModel.SortOrder = this.isSortOrder;
    }
    if (event?.direction) {
      this.taskSearchModel.SortOrder = event?.direction ? event.direction == "asc" ? 0 : 1 : 0;
    }

    if (isSearch) {
      if (this.searchText.length > 0 && this.searchText.length <= 2) {
        this.isLoading = false;
        return;
      } else {
        this.taskSearchModel.SearchText = this.searchText ? this.searchText : "";//changed null to ""
        this.isLoading = false;
      }
    }
    else {
      this.taskSearchModel.SearchText = ""; //changed to null
    }

    this._taskService.GetAllTask(this.taskSearchModel.PageSize,this.taskSearchModel.PageNumber, this.taskSearchModel.SearchText, this.taskSearchModel.SortBy, 
      this.taskSearchModel.SortOrder).subscribe((res)=>{
        // console.log("d",res);
        this.taskList = res.data;
        // console.log(this.taskList)
        if(res.pageInfo){
          if (event?.pageIndex >= 0) {
            this.taskSearchModel.PageNumber = res.pageInfo.currentPage - 1;
          } else {
            this.taskSearchModel.PageNumber = res.pageInfo.currentPage - 1;
          }
          this.taskSearchModel.PageSize = res.pageInfo.pageSize;
          this.taskSearchModel.TotalPages = res.pageInfo.totalPages;
          this.taskSearchModel.TotalCount = res.pageInfo.totalCount;
        }
        this.dataSource = new MatTableDataSource<Task>(this.taskList);
        // console.log(this.dataSource.data.findIndex(a => a.id ==6))
      })
  }

  

  onEdit(taskId: number): void {
    this.router.navigate(['updateTask/', taskId]);
    console.log(taskId);
  }
  
  onDeleteTask(row: any): void {
    debugger
    console.log('Delete clicked', row);
    this._taskService.DeleteTask(row).subscribe((res)=>{
      console.log(res);
      if(res && res.success){
        // console.log("dele",this.taskList)
        const index = this.taskList.findIndex(task => task.id === row);
        if (index >= 0) {
          this.taskList.splice(index, 1);
          this.taskSearchModel.TotalCount = this.taskList?.length;
          this.dataSource = new MatTableDataSource(this.taskList);
        }
        console.log("index value"+index)
      }
      alert("Task deleted Successfully")
    })
    this.router.navigate(['/deleted']);
    // this.getTaskList(null);
  }

  unFocus:any;
  onClearClick() {
    this.searchText = '';
    this.unFocus();
    this.getTaskList(null, true);
  }

 
  getInputValue(event: Event): void {
    const target = event.target as HTMLInputElement;
    console.log("UU",target.value);
    this.searchTextSubject.next(target.value);
  }
}
