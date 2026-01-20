
import { Server } from './types';

export const MOCK_SERVERS: Server[] = [
  { id: 'us-east', country: 'United States', city: 'New York', ping: 12, load: 45, flag: '🇺🇸' },
  { id: 'uk-lon', country: 'United Kingdom', city: 'London', ping: 84, load: 22, flag: '🇬🇧' },
  { id: 'de-fra', country: 'Germany', city: 'Frankfurt', ping: 92, load: 68, flag: '🇩🇪' },
  { id: 'jp-tok', country: 'Japan', city: 'Tokyo', ping: 156, load: 31, flag: '🇯🇵' },
  { id: 'ae-dxb', country: 'UAE', city: 'Dubai', ping: 112, load: 15, flag: '🇦🇪' },
  { id: 'nl-ams', country: 'Netherlands', city: 'Amsterdam', ping: 78, load: 89, flag: '🇳🇱' },
  { id: 'sg-sin', country: 'Singapore', city: 'Singapore', ping: 188, load: 54, flag: '🇸🇬' },
];

export const INITIAL_DATA_POINTS = [
  { time: '0s', download: 0, upload: 0 },
  { time: '5s', download: 12, upload: 2 },
  { time: '10s', download: 45, upload: 8 },
  { time: '15s', download: 32, upload: 5 },
  { time: '20s', download: 88, upload: 12 },
  { time: '25s', download: 76, upload: 10 },
  { time: '30s', download: 95, upload: 15 },
];

export const BRAND_PRIMARY = '#0ea5e9'; // Sky 500
export const BRAND_SECONDARY = '#d946ef'; // Fuchsia 500
