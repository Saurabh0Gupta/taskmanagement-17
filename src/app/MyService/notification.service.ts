import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { environment } from '../Environment/environment';

@Injectable({
  providedIn: 'root'
})
export class NotificationService {

  constructor(private http: HttpClient) { }
  // map() is used to transform the response inside the observable.
  getNotifications(): Observable<any> {
    return this.http.get(environment.APIUrl + 'notifications').pipe(
      map((response: any) => response) // Simply passing the response
    );
  }
}
