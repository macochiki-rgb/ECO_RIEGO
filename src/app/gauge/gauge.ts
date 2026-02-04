import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-gauge',
  template: `
    <div class="gauge-container">
      <div class="gauge">
        <div class="gauge-fill" [style.transform]="'rotate(' + value() * 1.8 + 'deg)'"></div>
        <div class="gauge-cover">{{ value() }}%</div>
      </div>
      <div class="gauge-label">{{ label() }}</div>
    </div>
  `,
  styles: [`
    .gauge-container {
      display: flex;
      flex-direction: column;
      align-items: center;
    }
    .gauge {
      width: 150px;
      height: 150px;
      border-radius: 50%;
      background: var(--shadow-color);
      position: relative;
      overflow: hidden;
    }
    .gauge-fill {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: var(--primary-color);
      transform-origin: center bottom;
    }
    .gauge-cover {
      position: absolute;
      width: 80%;
      height: 80%;
      background: var(--card-background);
      border-radius: 50%;
      top: 10%;
      left: 10%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.5rem;
      font-weight: 700;
    }
    .gauge-label {
      margin-top: 0.5rem;
      font-weight: 500;
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class GaugeComponent {
  value = input.required<number>();
  label = input.required<string>();
}
