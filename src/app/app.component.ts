import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HeaderComponent } from './header/header';
import { FooterComponent } from './footer/footer';
import { ConfigurationPanelComponent } from './configuration-panel/configuration-panel';
import { DashboardComponent } from './dashboard/dashboard';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [HeaderComponent, FooterComponent, ConfigurationPanelComponent, DashboardComponent]
})
export class AppComponent {
  title = 'eco-riego';
}
