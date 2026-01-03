
export type Category = 
  | 'Admissions' 
  | 'Examinations' 
  | 'Fee Structure' 
  | 'Academics' 
  | 'Facilities' 
  | 'Scholarships' 
  | 'Contact';

export interface CollegeData {
  category: Category;
  content: string;
  lastUpdated: string;
}

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  category?: Category;
  timestamp: Date;
}

export interface AppState {
  collegeInfo: Record<Category, CollegeData>;
  messages: Message[];
  isProcessing: boolean;
}
