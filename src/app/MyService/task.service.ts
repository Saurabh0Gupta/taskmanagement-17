import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { catchError, Observable, of, Subject, switchMap, throwError } from 'rxjs';
import { environment } from '../Environment/environment';

@Injectable({
  providedIn: 'root'
})
export class TaskService {

  constructor(private _http:HttpClient) { }

  CreateTask(data: any): Observable<any> {
    return this._http.post(environment.APIUrl+"createTask", data)
  }

  GetAllTask(pageSize:any,pageNumber: any, searchText: string, sortBy: any,  sortOrder: any) : Observable<any> {
    // return this._http.get(environment.APIUrl+"GetAllTasks?PageNumber=1&SortBy=title&SortOrder=")

    var url = environment.APIUrl + "GetAllTasks?";
    
    
    if (pageNumber >= 0) {
      if(pageNumber ==0){
        url += "PageNumber=" + 1;
      }else{
        url += "PageNumber=" + pageNumber;
      }
      
    }
    if (searchText) {
      url += "&SearchText=" + searchText;
    }
    if (pageSize >= 0) {
      url += "&PageSize=" + pageSize;
    }
    if (sortBy) {
      url += "&SortBy=" + sortBy;
    }
    if (sortOrder >= 0) {
      url += "&SortOrder=" + sortOrder;
    }

    return this._http.get(url).pipe(
      switchMap((response: any) => {
        return of(response);
      })
    );
  }

  GetTaskById(taskId: number): Observable<any>{
    return this._http.post(environment.APIUrl+"GetTaskById/"+taskId,taskId)
  }

  UpdateTask(data: any): Observable<any>{
    
    return this._http.put(environment.APIUrl+"updateTask", data)
  }

  DeleteTask(taskId: number): Observable<any>{
    debugger
    return this._http.delete(environment.APIUrl+"deleteTask/"+taskId);
  }
}
