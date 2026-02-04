import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-header',
  template: `
    <header class="app-header">
      <div class="logo">
        <img src="/assets/logo.png" alt="Eco Riego Logo" />
        <h1>Eco Riego</h1>
      </div>
      <div class="header-actions">
        <span class="date-time">{{currentDate() | date: 'medium'}}</span>
        <button class="btn-signin">Sign In</button>
        <button class="btn-register">Register</button>
      </div>
    </header>
  `,
  styles: [`
    .app-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 1rem 2rem;
      background-color: var(--card-background);
      box-shadow: 0 2px 4px var(--shadow-color);
    }
    .logo {
      display: flex;
      align-items: center;
    }
    .logo img {
      height: 40px;
      margin-right: 0.5rem;
    }
    .header-actions {
      display: flex;
      align-items: center;
      gap: 1rem;
    }
    .date-time {
      font-size: 0.9rem;
    }
    .btn-signin, .btn-register {
      padding: 0.5rem 1rem;
      border: none;
      border-radius: 5px;
      cursor: pointer;
    }
    .btn-signin {
      background-color: transparent;
      color: var(--primary-color);
    }
    .btn-register {
      background-color: var(--primary-color);
      color: white;
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule]
})
export class HeaderComponent {
  currentDate = signal(new Date());

  constructor() {
    setInterval(() => {
      this.currentDate.set(new Date());
    }, 1000);
  }
}
