import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  template: `
    <footer class="app-footer">
      <a href="#">Facebook</a>
      <a href="#">Twitter</a>
      <a href="#">Instagram</a>
    </footer>
  `,
  styles: [`
    .app-footer {
      display: flex;
      justify-content: center;
      gap: 2rem;
      padding: 1rem;
      background-color: var(--card-background);
      box-shadow: 0 -2px 4px var(--shadow-color);
    }
    a {
      color: var(--primary-color);
      text-decoration: none;
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class FooterComponent {}
