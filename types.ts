
export interface Server {
  id: string;
  country: string;
  city: string;
  ping: number;
  load: number;
  flag: string;
}

export interface DataPoint {
  time: string;
  download: number;
  upload: number;
}

export interface Message {
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export enum ConnectionStatus {
  DISCONNECTED = 'DISCONNECTED',
  CONNECTING = 'CONNECTING',
  CONNECTED = 'CONNECTED',
}
