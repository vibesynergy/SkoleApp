import { create } from 'zustand';
import { School } from '../types';

interface SchoolStore {
  selectedSchool: School | null;
  setSelectedSchool: (school: School | null) => void;
  clearSelectedSchool: () => void;
}

export const useSchoolStore = create<SchoolStore>((set) => ({
  selectedSchool: null,
  setSelectedSchool: (school) => set({ selectedSchool: school }),
  clearSelectedSchool: () => set({ selectedSchool: null }),
}));
