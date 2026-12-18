
export type Equipment = {
  id: number;
  name: string;
  type: 'camera' | 'laptop' | 'sensor' | 'projector';
  status: 'available' | 'borrowed' | 'repair';
  pricePerDay: number;
  year: number;
};

export const equipments: Equipment[] = [
  { id: 1, name: 'Canon EOS 90D', type: 'camera', status: 'available', pricePerDay: 300, year: 2562 },
  { id: 2, name: 'Sony A6400', type: 'camera', status: 'borrowed', pricePerDay: 350, year: 2563 },
  { id: 3, name: 'Dell Latitude 5420', type: 'laptop', status: 'available', pricePerDay: 250, year: 2564 },
  { id: 4, name: 'MacBook Air M1', type: 'laptop', status: 'borrowed', pricePerDay: 400, year: 2564 },
  { id: 5, name: 'Arduino Uno', type: 'sensor', status: 'available', pricePerDay: 50, year: 2560 },
  { id: 6, name: 'Temperature Sensor', type: 'sensor', status: 'repair', pricePerDay: 80, year: 2561 },
  { id: 7, name: 'Epson Projector', type: 'projector', status: 'available', pricePerDay: 200, year: 2562 },
  { id: 8, name: 'BenQ Projector', type: 'projector', status: 'borrowed', pricePerDay: 220, year: 2563 },
  { id: 9, name: 'Nikon D7500', type: 'camera', status: 'repair', pricePerDay: 320, year: 2565 },
  { id: 10, name: 'HP ProBook 450', type: 'laptop', status: 'available', pricePerDay: 180, year: 2566 },
];
