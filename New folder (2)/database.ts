// database.ts - Firestore Database Operations
import { 
  collection, 
  doc, 
  setDoc, 
  getDoc, 
  getDocs, 
  query, 
  where, 
  updateDoc,
  deleteDoc,
  onSnapshot,
  Unsubscribe
} from 'firebase/firestore';
import { db } from './firebase';
import { Chore, Submission, User, SubmissionStatus } from './types';

// ========== CHORES ==========

export const createChore = async (chore: Chore): Promise<void> => {
  await setDoc(doc(db, 'chores', chore.id), chore);
};

export const getChoresByFamily = async (familyId: string): Promise<Chore[]> => {
  const q = query(collection(db, 'chores'), where('familyId', '==', familyId));
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => doc.data() as Chore);
};

export const subscribeToChores = (
  familyId: string, 
  callback: (chores: Chore[]) => void
): Unsubscribe => {
  const q = query(collection(db, 'chores'), where('familyId', '==', familyId));
  return onSnapshot(q, (snapshot) => {
    const chores = snapshot.docs.map(doc => doc.data() as Chore);
    callback(chores);
  });
};

export const deleteChore = async (choreId: string): Promise<void> => {
  await deleteDoc(doc(db, 'chores', choreId));
};

// ========== SUBMISSIONS ==========

export const createSubmission = async (submission: Submission): Promise<void> => {
  await setDoc(doc(db, 'submissions', submission.id), submission);
};

export const getSubmissionsByFamily = async (familyId: string): Promise<Submission[]> => {
  const q = query(collection(db, 'submissions'), where('familyId', '==', familyId));
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => doc.data() as Submission);
};

export const subscribeToSubmissions = (
  familyId: string,
  callback: (submissions: Submission[]) => void
): Unsubscribe => {
  const q = query(collection(db, 'submissions'), where('familyId', '==', familyId));
  return onSnapshot(q, (snapshot) => {
    const submissions = snapshot.docs.map(doc => doc.data() as Submission);
    callback(submissions);
  });
};

export const updateSubmissionStatus = async (
  submissionId: string,
  status: SubmissionStatus
): Promise<void> => {
  await updateDoc(doc(db, 'submissions', submissionId), {
    status,
    reviewedAt: new Date().toISOString()
  });
};

// ========== USERS ==========

export const getUsersByFamily = async (familyId: string): Promise<User[]> => {
  const q = query(collection(db, 'users'), where('familyId', '==', familyId));
  const snapshot = await getDocs(q);
  return snapshot.docs.map(doc => doc.data() as User);
};

export const subscribeToFamilyMembers = (
  familyId: string,
  callback: (users: User[]) => void
): Unsubscribe => {
  const q = query(collection(db, 'users'), where('familyId', '==', familyId));
  return onSnapshot(q, (snapshot) => {
    const users = snapshot.docs.map(doc => doc.data() as User);
    callback(users);
  });
};

// ========== FAMILY ==========

export const getFamilyCode = async (familyId: string): Promise<string> => {
  const familyDoc = await getDoc(doc(db, 'families', familyId));
  if (!familyDoc.exists()) throw new Error('Family not found');
  return familyDoc.data().code;
};