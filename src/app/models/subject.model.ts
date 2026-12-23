export interface LocationPoint {
  name: string;
  address: string;
  time: string;
  latitude: number;
  longitude: number;
  status: 'current' | 'previous';
}

export interface Subject {
  id: number;
  name: string;
  alias: string;
  age: number;
  gender: string;
  nationality: string;
  category: 'High' | 'Medium' | 'Low';
  status: 'Active' | 'Under Surveillance' | 'In Custody';
  photo: string;
  lastSeen: string;
  phone: string;
  currentLocation: LocationPoint;
  travelHistory: LocationPoint[];
  notes: string;
}

export type SubjectForm = Pick<Subject, 'name'> & Partial<Omit<Subject, 'name'>>;

export type SubjectStatusFilter = 'All' | Subject['status'];
