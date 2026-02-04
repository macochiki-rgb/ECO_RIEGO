import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-notification',
  template: `
    <div class="notification" [class]="type()">
      <p>{{ message() }}</p>
      <button (click)="close.emit()" class="close-button">&times;</button>
    </div>
  `,
  styles: [`
    .notification {
      position: fixed;
      bottom: 20px;
      right: 20px;
      padding: 1rem;
      border-radius: 5px;
      color: white;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    .success {
      background-color: var(--primary-color);
    }
    .error {
      background-color: #e74c3c;
    }
    .close-button {
      background: transparent;
      border: none;
      color: white;
      font-size: 1.5rem;
      cursor: pointer;
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule]
})
export class NotificationComponent {
  message = input.required<string>();
  type = input<'success' | 'error'>('success');
  close = output<void>();
}
