export type MealTiming = 'before' | 'after' | 'with' | 'any';

export interface Medication {
  id: string;
  name: string;
  dosage: string;
  amount: string;
  meal: MealTiming;
  color: string;
  times: string[]; // ["08:00", "20:00"]
  stock?: number;
  isActive: boolean;
}

export type LogStatus = 'pending' | 'taken' | 'missed';

export interface MedLog {
  id: string;
  medicationId: string;
  date: string; // "YYYY-MM-DD"
  time: string; // "08:00"
  status: LogStatus;
  takenAt?: string; // ISO string
}
