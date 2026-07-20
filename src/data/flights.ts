import type { Flight } from '../types/domain';

export const initialFlights: Flight[] = [
  {
    id: 'flight-vn215-20260716',
    flightNumber: 'VN215',
    flightDate: '2026-07-16',
    origin: 'HAN',
    destination: 'SGN',
    aircraftType: 'Airbus A321',
    departureTime: '14:30',
    status: 'OPEN',
    assignedUldIds: ['uld-ake12345vn', 'uld-ake67890vn', 'uld-dpe23011vn'],
  },
  {
    id: 'flight-vj128-20260716',
    flightNumber: 'VJ128',
    flightDate: '2026-07-16',
    origin: 'DAD',
    destination: 'ICN',
    aircraftType: 'Airbus A330',
    departureTime: '18:10',
    status: 'OPEN',
    assignedUldIds: ['uld-aap55120vj', 'uld-ake44029vj'],
  },
  {
    id: 'flight-qh024-20260717',
    flightNumber: 'QH024',
    flightDate: '2026-07-17',
    origin: 'HPH',
    destination: 'PQC',
    aircraftType: 'Airbus A320',
    departureTime: '09:05',
    status: 'OPEN',
    assignedUldIds: ['uld-ake90011qh'],
  },
];
