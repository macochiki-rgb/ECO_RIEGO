import { ChangeDetectionStrategy, Component, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardComponent } from './dashboard/dashboard';
import { ConfigurationPanelComponent } from './configuration-panel/configuration-panel';
import { NotificationComponent } from './notification/notification';
import { NotificationService } from './notification';

@Component({
  selector: 'app-root',
  template: `
    <div class="app-container" [class.show-panel]="showPanel()">
      <header class="app-header">
        <h1>Eco Riego</h1>
        <button class="menu-toggle" (click)="showPanel.set(!showPanel())">
          <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 0 24 24" width="24px" fill="#FFFFFF"><path d="M0 0h24v24H0V0z" fill="none"/><path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"/></svg>
          <span>Menu</span>
        </button>
      </header>
      <main class="main-content">
        <app-configuration-panel class="config-panel-container" />
        <app-dashboard class="dashboard-container" />
      </main>
    </div>
    @if (notificationService.notification(); as notification) {
      <app-notification 
        [message]="notification.message" 
        [type]="notification.type" 
        (close)="notificationService.hide()" 
      />
    }
  `,
  styles: [`
    :host {
      display: block;
      height: 100vh;
      width: 100vw;
    }
    .app-container {
      display: flex;
      flex-direction: column;
      height: 100%;
    }
    .app-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 2rem;
      background: var(--primary-color-dark);
      color: white;
      box-shadow: 0 2px 5px rgba(0,0,0,0.2);
      z-index: 10;
    }
    h1 {
      color: white;
      margin: 0.5rem 0;
    }
    .menu-toggle {
        background: none;
        border: 1px solid white;
        border-radius: 5px;
        color: white;
        cursor: pointer;
        display: flex;
        align-items: center;
        gap: 0.5rem;
        padding: 0.5rem 1rem;
    }

    .main-content {
      display: flex;
      flex: 1;
      overflow: hidden; /* Prevent scrolling at this level */
    }

    .config-panel-container {
      width: 300px;
      border-right: 1px solid var(--shadow-color);
      transition: transform 0.3s ease-in-out;
      background: var(--card-background);
      overflow-y: auto; /* Allow scrolling inside the panel */
    }

    .dashboard-container {
      flex: 1; /* Takes up the remaining space */
      overflow-y: auto; /* Allows the dashboard to scroll if content overflows */
    }

    /* Mobile responsive: hide panel by default */
    @media (max-width: 768px) {
      .config-panel-container {
        position: absolute;
        left: 0;
        top: 0;
        bottom: 0;
        transform: translateX(-100%);
        z-index: 100;
      }
      .app-container.show-panel .config-panel-container {
        transform: translateX(0);
      }
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, DashboardComponent, ConfigurationPanelComponent, NotificationComponent]
})
export class AppComponent {
  showPanel = signal(true);
  notificationService = inject(NotificationService);
}
