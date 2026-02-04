import { Injectable, signal, computed, effect, inject } from '@angular/core';
import { NotificationService } from './notification';

const STORAGE_KEY_PLANTS = 'eco-riego-plants';
const STORAGE_KEY_SELECTED_PLANT_ID = 'eco-riego-selected-plant-id';

export enum PlantHealth {
  Good = 'good',
  Warning = 'warning',
  Danger = 'danger'
}

export interface Plant {
  id: number;
  name: string;
  humidity: number;
  temperature: number;
  light: number;
}

export interface PlantHealthStatus {
  level: PlantHealth;
  message: string;
}

const mockPlants: Plant[] = [
  { id: 1, name: 'Planta de fresas', humidity: 60, temperature: 22, light: 80 },
  { id: 2, name: 'Tomate', humidity: 75, temperature: 25, light: 90 },
  { id: 3, name: 'Lechuga', humidity: 50, temperature: 18, light: 70 },
  { id: 4, name: 'Planta moribunda', humidity: 20, temperature: 35, light: 50 },
];

@Injectable({
  providedIn: 'root'
})
export class PlantService {
  notificationService = inject(NotificationService);
  plants = signal<Plant[]>(mockPlants);
  selectedPlant = signal<Plant>(mockPlants[0]);

  plantHealth = computed<PlantHealthStatus>(() => {
    const plant = this.selectedPlant();
    if (plant.humidity < 30) {
      return { level: PlantHealth.Danger, message: '¡Necesita agua urgentemente!' };
    }
    if (plant.temperature > 30) {
      return { level: PlantHealth.Danger, message: '¡Demasiado calor!' };
    }
    if (plant.humidity < 50) {
      return { level: PlantHealth.Warning, message: 'Necesita un poco de agua.' };
    }
    if (plant.temperature > 28) {
      return { level: PlantHealth.Warning, message: 'Un poco de calor.' };
    }
    return { level: PlantHealth.Good, message: '¡Tu planta está sana y feliz!' };
  });

  constructor() {
    this.loadFromStorage();

    effect(() => {
      const health = this.plantHealth();
      if (health.level === PlantHealth.Danger || health.level === PlantHealth.Warning) {
        this.notificationService.show(health.message, health.level === PlantHealth.Danger ? 'error' : 'success');
      }
    });

    effect(() => {
      this.saveToStorage();
    });
  }

  selectPlant(plant: Plant) {
    this.selectedPlant.set(plant);
  }

  updatePlantName(newName: string) {
    this.selectedPlant.update(plant => ({ ...plant, name: newName }));
    this.plants.update(plants => 
      plants.map(p => 
        p.id === this.selectedPlant().id ? { ...p, name: newName } : p
      )
    );
  }

  private loadFromStorage() {
    const plantsStr = localStorage.getItem(STORAGE_KEY_PLANTS);
    if (plantsStr) {
      this.plants.set(JSON.parse(plantsStr));
    }

    const selectedPlantIdStr = localStorage.getItem(STORAGE_KEY_SELECTED_PLANT_ID);
    if (selectedPlantIdStr) {
      const selectedId = parseInt(selectedPlantIdStr, 10);
      const selectedPlant = this.plants().find(p => p.id === selectedId);
      if (selectedPlant) {
        this.selectedPlant.set(selectedPlant);
      }
    }
  }

  private saveToStorage() {
    localStorage.setItem(STORAGE_KEY_PLANTS, JSON.stringify(this.plants()));
    localStorage.setItem(STORAGE_KEY_SELECTED_PLANT_ID, this.selectedPlant().id.toString());
  }
}
