export interface ScriptInput {
  topic: string;
  length: 'shorts' | 'medium' | 'long';
  tone: 'friendly' | 'professional' | 'funny';
  extraRequests?: string;
}

export interface ScriptOutput {
  title: string;
  opening: string;
  body: string;
  closing: string;
  fullText: string;
}

export type AppScreen = 'home' | 'input' | 'result' | 'guide';
