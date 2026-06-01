
export interface Master {
  name: string;
  isEliminated: boolean;
}

export interface Servant {
  name:string;
  class: ServantClass;
  isEliminated: boolean;
}

export interface CharacterPair {
  id: string;
  master: Master;
  servant: Servant;
}

export interface LogEntry {
  id: string;
  narration: string;
  summary: string;
}

export type GameState = 'pre-game' | 'running' | 'ended';

export enum ServantClass {
  Saber = 'Saber',
  Archer = 'Archer',
  Lancer = 'Lancer',
  Rider = 'Rider',
  Caster = 'Caster',
  Assassin = 'Assassin',
  Berserker = 'Berserker',
  Avenger = 'Avenger',
  Ruler = 'Ruler',
  Shielder = 'Shielder',
}

export interface GeminiResponse {
  narration: string;
  summary: string;
  eliminated: string[];
  commandSealsUsed: { masterName: string; count: number }[];
}
