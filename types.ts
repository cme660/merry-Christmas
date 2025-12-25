
export enum TreeState {
  CHAOS = 'CHAOS',
  FORMED = 'FORMED'
}

export interface OrnamentData {
  chaosPos: [number, number, number];
  targetPos: [number, number, number];
  type: 'gift' | 'ball' | 'light' | 'candy';
  color: string;
  weight: number;
}
