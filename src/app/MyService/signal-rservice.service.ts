import { ConnectionService } from 'ng-connection-service';
import { Injectable, NgZone } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import * as signalR from '@microsoft/signalr';
import { environment } from '../Environment/environment';

@Injectable({
  providedIn: 'root'
})
export class SignalRServiceService {
  private hubConnection!: signalR.HubConnection;
  private keepAliveInterval: number = 30000;
  isReceiveNotification = new BehaviorSubject<boolean>(false);
  isNotAvailable = false;
  
  constructor(private ngZone: NgZone,
    private connectionService: ConnectionService) {
    // Code to check whether internet connection is available or not
    this.connectionService.monitor().subscribe((isConnected: any) => {
      if (!isConnected['hasNetworkConnection']) {
        this.hubConnection.stop();
      } else if (isConnected['hasNetworkConnection']) {
        if (this.hubConnection) {
          if (this.hubConnection.state != signalR.HubConnectionState.Connected) {
            if (this.hubConnection.state != signalR.HubConnectionState.Connecting) {
              this.isReceiveNotification.next(true);
              this.startConnection();
            }
          }
        }
      }
    });
  }

  public startConnection = () => {
    const url = environment.APIUrl + 'notificationHub';
    this.hubConnection = new signalR.HubConnectionBuilder()
      .withUrl(url) //backend url
      .withAutomaticReconnect() // automatic tries to reconnect if connection drops
      .build();

    this.hubConnection
      .start()
      .then(() => {
        this.setupKeepAlive();
      })
      .catch(err => {
        this.reconnect();
      });

    this.hubConnection.on('SendNotification', (message: any, body: string) => {
      console.log('Received Notification:', message);
      if (message) {
        localStorage.setItem('notificationMessage', message);
        this.isReceiveNotification.next(true);
      }
    });

    this.hubConnection.on('CloseConnection', () => {
      this.hubConnection.stop();
    });
  };

  private setupKeepAlive() {
    setInterval(() => {
      if (this.hubConnection && this.hubConnection.state === signalR.HubConnectionState.Connected) {
        this.hubConnection.send('KeepAlive');
        console.log("listening")
      }
    }, this.keepAliveInterval);
  }

  private reconnect() {
    setTimeout(() => this.startConnection(), this.keepAliveInterval);
  }
}

