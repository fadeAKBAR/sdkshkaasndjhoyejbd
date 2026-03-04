
export interface Student {
  id: string;
  name: string;
  nis: string;
  role?: 'admin' | 'student';
}

export interface Schedule {
  day: string;
  date: string;
  hours: number;
  topic: string;
}

export interface OperatingSystem {
  id: string;
  name: string;
  history: string;
  features: string[];
  installationSteps: string[];
  image: string;
}
