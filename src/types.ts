export enum Mode {
  THINKING_ANALYZER = 'THINKING_ANALYZER',
  DEBATE_MODE = 'DEBATE_MODE',
  SCENARIO_TRAINER = 'SCENARIO_TRAINER',
  MISTAKE_LAB = 'MISTAKE_LAB',
  PERSONALITY_ENGINE = 'PERSONALITY_ENGINE',
  LEARNING_MODE = 'LEARNING_MODE'
}

export interface UserProfile {
  experience: 'Beginner' | 'Intermediate' | 'Advanced';
  weakness: string;
  style: 'Aggressive' | 'Conservative' | 'Systematic' | 'Discretionary';
}

export interface MentorResponse {
  mode: Mode;
  analysis: string;
  mistakes: string[];
  improvement: string[];
  score?: number;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'mentor';
  content: string;
  response?: MentorResponse;
  timestamp: number;
}
