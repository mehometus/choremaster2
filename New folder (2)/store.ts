
import { User, UserRole, Chore, ChoreFrequency, Submission } from './types';

const FAMILY_ID = 'fam_123';

export const ALL_USERS: User[] = [
  { id: 'u1', name: 'Sarah (Mom)', email: 'mom@example.com', role: UserRole.PARENT, familyId: FAMILY_ID, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah' },
  { id: 'u2', name: 'Alex', email: 'alex@example.com', role: UserRole.CHILD, familyId: FAMILY_ID, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex' },
  { id: 'u3', name: 'Maya', email: 'maya@example.com', role: UserRole.CHILD, familyId: FAMILY_ID, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Maya' },
];

const MOCK_CHORES: Chore[] = [
  { id: 'c1', title: 'Make Bed', description: 'Tidy pillows and sheets.', frequency: ChoreFrequency.DAILY, familyId: FAMILY_ID, createdById: 'u1', assignedToIds: ['u2', 'u3'] },
  { id: 'c2', title: 'Empty Dishwasher', description: 'Put all clean dishes away.', frequency: ChoreFrequency.DAILY, familyId: FAMILY_ID, createdById: 'u1', assignedToIds: ['u2'] },
];

const STORAGE_KEY = 'chore_referee_v1';

export const getStoredData = () => {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) return JSON.parse(saved);
  return {
    chores: MOCK_CHORES,
    submissions: [] as Submission[],
    currentUser: ALL_USERS[0]
  };
};

export const saveData = (data: any) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
};
