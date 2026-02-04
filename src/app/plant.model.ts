export interface Plant {
  id: number;
  apodo: string;
  especie: string;
  imagen: string;
  icon: string; // Added icon property
  sensorData?: SensorData;
}

export interface SensorData {
  humedad: number;
  temperatura: number;
  luz: number;
}
