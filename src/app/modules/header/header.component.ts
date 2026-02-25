import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { NotificatonComponent } from '../../commmon/notificaton/notificaton.component';
import { SignalRServiceService } from '../../MyService/signal-rservice.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule,NotificatonComponent],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent implements OnInit {
  isMenuOpen: boolean = false;
  isMenuIcon: boolean = false;
  isCancelOpen: boolean = false;

  constructor( private _signalService: SignalRServiceService){

  }
  OnMenuClick(): void {
    this.isMenuOpen = true; 
    this.isCancelOpen = true;
    this.isMenuIcon = false; 
    
  }

  
  OnCancelClick(): void {
    this.isMenuOpen = false;
    this.isCancelOpen = false;
    this.isMenuIcon=true; 
  }


  ngOnInit(): void {
    this.isMenuIcon = true;

    // this._signalService.isReceiveNotification.subscribe(res => {
    //   if (res) {
    //       const message = localStorage.getItem('notificationMessage');
    //       if (message) {
    //           localStorage.removeItem('notificationMessage');
    //           console.log(localStorage.removeItem('notificationMessage'))
    //       }
    //   }
  // });
  }
}
