import { ChangeDetectionStrategy, Component, signal, inject, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GaugeComponent } from '../gauge/gauge';
import { PlantService, PlantHealth } from '../plant';

@Component({
  selector: 'app-dashboard',
  template: `
    <div class="dashboard">
      <div class="dashboard-header">
        <h2 (click)="isEditingName.set(true)">
          @if (!isEditingName()) {
            <span>{{plantName()}}</span>
          } @else {
            <input (blur)="saveName($event)" (keyup.enter)="saveName($event)" [value]="plantName()" />
          }
        </h2>
      </div>
      <div class="gauges">
        <app-gauge [value]="humidity()" label="Humedad" />
        <app-gauge [value]="temperature()" label="Temperatura" />
        <app-gauge [value]="light()" label="Luz" />
      </div>
      <div class="status-section">
        <h3>Estado de la planta</h3>
        <div class="status-message" [class]="plantHealth().level">
          <p>{{ plantHealth().message }}</p>
        </div>
      </div>
    </div>
  `,
  styles: [
    `
    .dashboard {
      padding: 2rem;
      display: flex;
      flex-direction: column;
      align-items: center; /* Center horizontally */
    }
    .dashboard-header {
      width: 100%;
      text-align: center;
      margin-bottom: 2rem;
    }
    h2 {
      cursor: pointer;
      display: inline-block;
    }
    .gauges {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 2rem;
      width: 100%;
      max-width: 800px; /* Max width for the gauges grid */
      margin: 2rem 0;
    }
    input {
      font-size: 1.5rem;
      font-weight: 700;
      border: none;
      background: transparent;
      border-bottom: 2px solid var(--primary-color);
      text-align: center;
    }
    .status-section {
      margin-top: 2rem;
      text-align: center;
    }
    .status-message {
      padding: 1rem 2rem;
      border-radius: 5px;
      display: inline-block;
    }
    .status-message.good {
      background: var(--primary-color);
      color: white;
    }
    .status-message.warning {
      background: #f1c40f;
      color: white;
    }
    .status-message.danger {
      background: #e74c3c;
      color: white;
    }

    /* Responsive adjustments */
    @media (max-width: 992px) {
      .gauges {
        grid-template-columns: 1fr;
        max-width: 300px;
      }
    }
  `
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, GaugeComponent]
})
export class DashboardComponent {
  plantService = inject(PlantService);
  plantName = computed(() => this.plantService.selectedPlant().name);
  isEditingName = signal(false);
  humidity = computed(() => this.plantService.selectedPlant().humidity);
  temperature = computed(() => this.plantService.selectedPlant().temperature);
  light = computed(() => this.plantService.selectedPlant().light);
  plantHealth = computed(() => this.plantService.plantHealth());

  saveName(event: any) {
    this.plantService.updatePlantName(event.target.value);
    this.isEditingName.set(false);
  }
}
