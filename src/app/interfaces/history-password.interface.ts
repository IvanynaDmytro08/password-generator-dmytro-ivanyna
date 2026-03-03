export interface SavedPassword {
  value: string;
  strength: 'Low' | 'Medium' | 'High';
  date: Date;
}
