export type Sender = 'me' | 'peer' | 'ai' | 'system';

export interface Message {
  id: string;
  text: string;
  sender: Sender;
  timestamp: Date;
}

export type ChatMode = 'h2h' | 'ai' | null;

export type AppState = 'home' | 'matching' | 'chatting' | 'ended';

export interface ChatSession {
  id: string;
  startTime: number;
  mode: ChatMode;
  messages: Message[];
}
