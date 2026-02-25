import { OverlayRef } from '@angular/cdk/overlay';
import { CommonModule, NgIf,NgFor } from '@angular/common';
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { NotificationService } from '../../MyService/notification.service';
import { SignalRServiceService } from '../../MyService/signal-rservice.service';
import { NotificatinModel } from './notification-model';

@Component({
  selector: 'app-notificaton',
  standalone: true,
  imports: [NgIf, NgFor, CommonModule], 
  templateUrl: './notificaton.component.html',
  styleUrl: './notificaton.component.css'
})
export class NotificatonComponent {
  unreadCount: number = 0;
  notifications: NotificatinModel []= [];
  isNotificationShow = false;
  constructor(private signalRServiceService: SignalRServiceService,
    private notificationService: NotificationService,
    private _router: Router,
  ) { }
  private _overlayRef!: OverlayRef;
  messages = [];
  ngOnInit() {
    this.signalRServiceService.startConnection();
    this.getAllNofitications();
    this.signalRServiceService.isReceiveNotification.subscribe(res => {
      if (res) {
        this.getAllNofitications();
      }
    });
  }

  getAllNofitications() {
    this.notificationService.getNotifications().subscribe(res => {
      if (res?.success) {
        this.notifications = res?.data;
        this._calculateUnreadCount();
      }
    })
  }

  openPanel() {
    this.isNotificationShow = true;
  }

  deleteNotification(notification: any){

  }

  updateNotification(notification: any,  status: string){

  }

  closeNotification(){
    this.isNotificationShow = false;
  }
  
  openNotification(notification: any) {
    if (notification?.status == "New")
        this.updateNotification(notification, "Read");
    switch (notification?.type) {
        case 'New Campaign':
        case 'Ended campaigns':
            this._router.navigate(['campaigns']);
            break;
    }
}

    /**
     * Calculate the unread count
     *
     * @private
     */
    private _calculateUnreadCount(): void {
      let count = 0;

      if (this.notifications && this.notifications.length) {
          count = this.notifications.filter((notification: any) => notification.status != 'Read').length;
      }

      this.unreadCount = count;
  }
}
