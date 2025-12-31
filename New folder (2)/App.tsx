
// App.tsx - FIREBASE INTEGRATED VERSION
import React, { useState, useEffect } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { User, UserRole, Chore, Submission, SubmissionStatus, ChoreFrequency } from './types';
import { auth } from './firebase';
import { getCurrentUser, signOut } from './AuthFlow';
import { 
  createChore, 
  subscribeToChores, 
  subscribeToSubmissions,
  subscribeToFamilyMembers,
  updateSubmissionStatus,
  createSubmission,
  getFamilyCode
} from './database';
import { uploadPhotoProof } from './storage';
import Layout from './components/Layout';
import ParentDashboard from './components/ParentDashboard';
import ChildDashboard from './components/ChildDashboard';
import Leaderboard from './components/Leaderboard';
import Settings from './components/Settings';
import AuthFlow from './AuthFlow';

export type TabType = 'dashboard' | 'leaderboard' | 'settings';

const App: React.FC = () => {
  const [authChecking, setAuthChecking] = useState(true);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [familyMembers, setFamilyMembers] = useState<User[]>([]);
  const [chores, setChores] = useState<Chore[]>([]);
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [activeTab, setActiveTab] = useState<TabType>('dashboard');
  const [familyCode, setFamilyCode] = useState<string>('');

  // Check authentication state
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        const userData = await getCurrentUser(firebaseUser);
        setCurrentUser(userData);
      } else {
        setCurrentUser(null);
      }
      setAuthChecking(false);
    });

    return () => unsubscribe();
  }, []);

  // Subscribe to real-time data when user is authenticated
  useEffect(() => {
    if (!currentUser) return;

    // Subscribe to family members
    const unsubMembers = subscribeToFamilyMembers(currentUser.familyId, (members) => {
      setFamilyMembers(members);
    });

    // Subscribe to chores
    const unsubChores = subscribeToChores(currentUser.familyId, (choresList) => {
      setChores(choresList);
    });

    // Subscribe to submissions
    const unsubSubmissions = subscribeToSubmissions(currentUser.familyId, (submissionsList) => {
      setSubmissions(submissionsList);
    });

    // Get family code
    getFamilyCode(currentUser.familyId).then(code => setFamilyCode(code));

    return () => {
      unsubMembers();
      unsubChores();
      unsubSubmissions();
    };
  }, [currentUser]);

  // Handle switching between family members (demo mode)
  const handleSwitchRole = (userId: string) => {
    const user = familyMembers.find(u => u.id === userId);
    if (user) {
      setCurrentUser(user);
      setActiveTab('dashboard');
    }
  };

  // Handle adding a new chore
  const handleAddChore = async (choreData: Partial<Chore>) => {
    if (!currentUser) return;

    const newChore: Chore = {
      id: `c_${Date.now()}`,
      title: choreData.title || 'New Chore',
      description: choreData.description || '',
      frequency: choreData.frequency || ChoreFrequency.DAILY,
      familyId: currentUser.familyId,
      createdById: currentUser.id,
      assignedToIds: choreData.assignedToIds || [],
    };

    await createChore(newChore);
  };

  // Handle reviewing a submission
  const handleReview = async (submissionId: string, status: SubmissionStatus) => {
    await updateSubmissionStatus(submissionId, status);
  };

  // Handle submitting photo proof
  const handleSubmitProof = async (choreId: string, photo: string) => {
    if (!currentUser) return;

    try {
      // Upload photo to Firebase Storage
      const photoUrl = await uploadPhotoProof(photo, currentUser.familyId, currentUser.id);

      // Create submission
      const newSubmission: Submission = {
        id: `s_${Date.now()}`,
        choreId,
        childId: currentUser.id,
        photoUrl,
        status: SubmissionStatus.PENDING,
        submittedAt: new Date().toISOString(),
        familyId: currentUser.familyId
      };

      await createSubmission(newSubmission);
    } catch (error) {
      console.error('Error submitting proof:', error);
      alert('Failed to submit photo. Please try again.');
    }
  };

  // Handle logout
  const handleLogout = async () => {
    await signOut();
    setCurrentUser(null);
    setFamilyMembers([]);
    setChores([]);
    setSubmissions([]);
  };

  // Render content based on active tab
  const renderContent = () => {
    if (!currentUser) return null;

    const children = familyMembers.filter(u => u.role === UserRole.CHILD);

    switch (activeTab) {
      case 'leaderboard':
        return <Leaderboard children={children} submissions={submissions} />;
      case 'settings':
        return <Settings user={currentUser} familyCode={familyCode} onLogout={handleLogout} />;
      default:
        return currentUser.role === UserRole.PARENT ? (
          <ParentDashboard 
            chores={chores} 
            submissions={submissions} 
            children={children} 
            onAddChore={handleAddChore} 
            onReview={handleReview} 
          />
        ) : (
          <ChildDashboard 
            child={currentUser} 
            assignedChores={chores.filter(c => c.assignedToIds.includes(currentUser.id))} 
            submissions={submissions} 
            onSubmit={handleSubmitProof} 
          />
        );
    }
  };

  // Show loading while checking auth
  if (authChecking) {
    return (
      <div className="h-screen w-screen flex items-center justify-center bg-gradient-to-br from-indigo-600 via-violet-700 to-purple-800">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-white/30 border-t-white rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-white font-bold">Loading ChoreMaster...</p>
        </div>
      </div>
    );
  }

  // Show auth flow if not logged in
  if (!currentUser) {
    return <AuthFlow onAuthComplete={() => {}} />;
  }

  // Show main app
  return (
    <Layout 
      user={currentUser} 
      availableUsers={familyMembers} 
      onSwitchRole={handleSwitchRole} 
      activeTab={activeTab} 
      setActiveTab={setActiveTab}
    >
      {renderContent()}
    </Layout>
  );
};

export default App;
