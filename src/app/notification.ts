import { Injectable, signal } from '@angular/core';

export interface AppNotification {
  message: string;
  type: 'success' | 'error';
}

@Injectable({
  providedIn: 'root'
})
export class NotificationService {
  notification = signal<AppNotification | null>(null);

  show(message: string, type: 'success' | 'error' = 'success') {
    this.notification.set({ message, type });
    setTimeout(() => this.hide(), 5000); // Auto-hide after 5 seconds
  }

  hide() {
    this.notification.set(null);
  }
}
