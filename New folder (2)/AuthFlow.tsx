// AuthFlow.tsx - Login and Signup Flow with Role Selection
import React, { useState } from 'react';
import { UserRole } from './types';
import { signIn, signUp } from './AuthFlow';

type Screen = 'role' | 'login' | 'signup';

interface AuthFlowProps {
  onAuthComplete: () => void;
}

const AuthFlow: React.FC<AuthFlowProps> = ({ onAuthComplete }) => {
  const [screen, setScreen] = useState<Screen>('role');
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Form fields
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [familyCode, setFamilyCode] = useState('');

  const handleRoleSelect = (role: UserRole) => {
    setSelectedRole(role);
    setScreen('signup');
  };

  const handleSignUp = async () => {
    if (!selectedRole) return;
    
    setLoading(true);
    setError(null);

    try {
      await signUp(email, password, name, selectedRole, familyCode || undefined);
      onAuthComplete();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSignIn = async () => {
    setLoading(true);
    setError(null);

    try {
      await signIn(email, password);
      onAuthComplete();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Role Selection Screen
  if (screen === 'role') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-600 via-violet-700 to-purple-800 flex flex-col items-center justify-center p-6">
        <div className="text-center mb-12">
          <div className="w-20 h-20 bg-white/20 backdrop-blur-md rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-2xl">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-white" viewBox="0 0 20 20" fill="currentColor">
              <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z" />
              <path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clipRule="evenodd" />
            </svg>
          </div>
          <h1 className="text-4xl font-black text-white mb-2 tracking-tight">Welcome to ChoreMaster</h1>
          <p className="text-indigo-100 font-medium">Are you a parent or child?</p>
        </div>

        <div className="space-y-4 w-full max-w-sm">
          <button
            onClick={() => handleRoleSelect(UserRole.PARENT)}
            className="w-full bg-white/90 backdrop-blur-xl p-8 rounded-3xl shadow-2xl hover:bg-white transition-all active:scale-95 group"
          >
            <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-indigo-700 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
            <h3 className="text-xl font-black text-slate-900 mb-1">I'm a Parent</h3>
            <p className="text-sm text-slate-500 font-medium">Create and manage family chores</p>
          </button>

          <button
            onClick={() => handleRoleSelect(UserRole.CHILD)}
            className="w-full bg-white/90 backdrop-blur-xl p-8 rounded-3xl shadow-2xl hover:bg-white transition-all active:scale-95 group"
          >
            <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-emerald-700 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-xl font-black text-slate-900 mb-1">I'm a Child</h3>
            <p className="text-sm text-slate-500 font-medium">Complete chores and earn rewards</p>
          </button>
        </div>

        <button
          onClick={() => setScreen('login')}
          className="mt-8 text-white/80 hover:text-white font-bold text-sm transition-colors"
        >
          Already have an account? Sign in
        </button>
      </div>
    );
  }

  // Login Screen
  if (screen === 'login') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-600 via-violet-700 to-purple-800 flex flex-col items-center justify-center p-6">
        <div className="w-full max-w-sm bg-white/95 backdrop-blur-xl rounded-[3rem] p-8 shadow-2xl">
          <h2 className="text-3xl font-black text-slate-900 mb-8 text-center">Sign In</h2>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-2xl mb-4 text-sm font-medium">
              {error}
            </div>
          )}

          <div className="space-y-4">
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-4 bg-slate-100/50 border-2 border-transparent focus:border-indigo-500 rounded-2xl outline-none font-semibold transition-all"
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-4 bg-slate-100/50 border-2 border-transparent focus:border-indigo-500 rounded-2xl outline-none font-semibold transition-all"
            />

            <button
              onClick={handleSignIn}
              disabled={loading || !email || !password}
              className="w-full bg-indigo-600 disabled:bg-slate-300 text-white p-4 rounded-2xl font-black shadow-xl transition-all active:scale-95"
            >
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </div>

          <button
            onClick={() => {
              setScreen('role');
              setError(null);
            }}
            className="w-full mt-6 text-slate-500 hover:text-slate-700 font-bold text-sm transition-colors"
          >
            ← Back to role selection
          </button>
        </div>
      </div>
    );
  }

  // Sign Up Screen
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-600 via-violet-700 to-purple-800 flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-sm bg-white/95 backdrop-blur-xl rounded-[3rem] p-8 shadow-2xl">
        <h2 className="text-3xl font-black text-slate-900 mb-2 text-center">
          {selectedRole === UserRole.PARENT ? 'Parent Sign Up' : 'Child Sign Up'}
        </h2>
        <p className="text-sm text-slate-500 mb-8 text-center font-medium">
          {selectedRole === UserRole.PARENT 
            ? 'Create your family account' 
            : 'Join your family with a code'}
        </p>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-2xl mb-4 text-sm font-medium">
            {error}
          </div>
        )}

        <div className="space-y-4">
          <input
            type="text"
            placeholder="Your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full p-4 bg-slate-100/50 border-2 border-transparent focus:border-indigo-500 rounded-2xl outline-none font-semibold transition-all"
          />
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-4 bg-slate-100/50 border-2 border-transparent focus:border-indigo-500 rounded-2xl outline-none font-semibold transition-all"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-4 bg-slate-100/50 border-2 border-transparent focus:border-indigo-500 rounded-2xl outline-none font-semibold transition-all"
          />

          {selectedRole === UserRole.CHILD && (
            <input
              type="text"
              placeholder="Family Code (from parent)"
              value={familyCode}
              onChange={(e) => setFamilyCode(e.target.value)}
              className="w-full p-4 bg-slate-100/50 border-2 border-transparent focus:border-emerald-500 rounded-2xl outline-none font-semibold transition-all"
            />
          )}

          <button
            onClick={handleSignUp}
            disabled={loading || !email || !password || !name || (selectedRole === UserRole.CHILD && !familyCode)}
            className="w-full bg-indigo-600 disabled:bg-slate-300 text-white p-4 rounded-2xl font-black shadow-xl transition-all active:scale-95"
          >
            {loading ? 'Creating account...' : 'Create Account'}
          </button>
        </div>

        <button
          onClick={() => {
            setScreen('role');
            setError(null);
          }}
          className="w-full mt-6 text-slate-500 hover:text-slate-700 font-bold text-sm transition-colors"
        >
          ← Back to role selection
        </button>
      </div>
    </div>
  );
};

export default AuthFlow;