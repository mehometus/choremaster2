
export enum UserRole {
  PARENT = 'PARENT',
  CHILD = 'CHILD'
}

export enum ChoreFrequency {
  DAILY = 'DAILY',
  WEEKLY = 'WEEKLY',
  ONE_TIME = 'ONE_TIME'
}

export enum SubmissionStatus {
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED'
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  familyId: string;
  avatar: string;
}

export interface Chore {
  id: string;
  title: string;
  description: string;
  frequency: ChoreFrequency;
  familyId: string;
  createdById: string;
  assignedToIds: string[];
}

export interface Submission {
  id: string;
  choreId: string;
  childId: string;
  photoUrl: string;
  submittedAt: string;
  status: SubmissionStatus;
  reviewedAt?: string;
}
