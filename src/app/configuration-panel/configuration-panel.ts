import { ChangeDetectionStrategy, Component, signal, inject } from '@angular/core';
import { PlantService, Plant } from '../plant';
import { CommonModule } from '@angular/common';
import { NotificationService } from '../notification';

@Component({
  selector: 'app-configuration-panel',
  template: `
    <aside [class.open]="isOpen()" class="configuration-panel">
      <button (click)="togglePanel()" class="toggle-button">
        <img src="/assets/menu-icon.svg" alt="Menu" />
      </button>
      <div class="panel-content">
        <h2>Configuracion de riego</h2>
        <p>SELECCIONA TU PLANTA</p>
        <div class="plant-selection">
          @for (plant of plantService.plants(); track plant.id) {
            <div (click)="selectPlant(plant)" class="plant-card" [class.selected]="plant.id === plantService.selectedPlant().id">
              {{ plant.name }}
            </div>
          }
        </div>
        <button (click)="saveConfiguration()" class="btn-save">GUARDAR</button>
      </div>
    </aside>
  `,
  styles: [`
    .configuration-panel {
      width: 300px;
      background-color: var(--card-background);
      padding: 1rem;
      transition: transform 0.3s ease-in-out;
      transform: translateX(-100%);
      position: relative;
    }
    .configuration-panel.open {
      transform: translateX(0);
    }
    .toggle-button {
      position: absolute;
      right: -40px;
      top: 1rem;
      background: var(--primary-color);
      border: none;
      border-top-right-radius: 5px;
      border-bottom-right-radius: 5px;
      cursor: pointer;
      padding: 0.5rem;
    }
     .toggle-button img {
      width: 20px;
      height: 20px;
    }
    .panel-content {
      /* Styles for the content inside the panel */
    }
    .plant-selection {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 1rem;
      margin: 1rem 0;
    }
    .plant-card {
      padding: 1rem;
      background-color: var(--shadow-color);
      border-radius: 5px;
      cursor: pointer;
      text-align: center;
    }
    .plant-card.selected {
      background-color: var(--primary-color);
      color: white;
    }
    .btn-save {
      width: 100%;
      padding: 0.75rem;
      background-color: var(--primary-color);
      color: white;
      border: none;
      border-radius: 5px;
      cursor: pointer;
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule]
})
export class ConfigurationPanelComponent {
  isOpen = signal(true);
  plantService = inject(PlantService);
  notificationService = inject(NotificationService);

  togglePanel() {
    this.isOpen.set(!this.isOpen());
  }

  selectPlant(plant: Plant) {
    this.plantService.selectPlant(plant);
  }

  saveConfiguration() {
    this.notificationService.show('¡Configuración guardada con éxito!');
  }
}
