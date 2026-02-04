import { inject, Injectable, signal } from '@angular/core';
import { Plant } from './plant.model';
import { IconService } from './icon.service';

@Injectable({
  providedIn: 'root'
})
export class PlantService {
  private iconService = inject(IconService);
  private plants = signal<Plant[]>([]);

  constructor() {
    const initialPlants: Omit<Plant, 'icon'>[] = [
      {
        id: 1,
        apodo: 'Monstera',
        especie: 'Monstera Deliciosa',
        imagen: 'https://images.unsplash.com/photo-1618778001205-6a59e735165a?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        sensorData: {
          humedad: 65,
          temperatura: 22,
          luz: 75
        }
      },
      {
        id: 2,
        apodo: 'Ficus',
        especie: 'Ficus Lyrata',
        imagen: 'https://images.unsplash.com/photo-1628791222419-a3c936791b53?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        sensorData: {
          humedad: 70,
          temperatura: 21,
          luz: 90
        }
      },
      {
        id: 3,
        apodo: 'Pothos',
        especie: 'Epipremnum Aureum',
        imagen: 'https://images.unsplash.com/photo-1596798024469-6b8b0b8f0b0f?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
        sensorData: {
          humedad: 60,
          temperatura: 23,
          luz: 60
        }
      }
    ];

    const plantsWithIcons = initialPlants.map(plant => ({
      ...plant,
      icon: this.iconService.getPlantIcon(plant.apodo.charAt(0), '#ffffff', '#6a994e')
    }));

    this.plants.set(plantsWithIcons);
  }

  getPlants() {
    return this.plants();
  }
}
