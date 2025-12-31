/**
 * App context for managing global state
 */
import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import type { User, ConsentPreferences, RiskLevel, CheckInEntry, TrendDataPoint } from '../types';
import { getLocalStorage, setLocalStorage, removeLocalStorage } from '../lib/utils';
import { LOCAL_STORAGE_KEYS } from '../lib/constants';

interface AppContextType {
  user: User | null;
  setUser: (user: User | null) => void;
  consentPreferences: ConsentPreferences | null;
  setConsentPreferences: (preferences: ConsentPreferences) => void;
  currentRiskLevel: RiskLevel;
  setCurrentRiskLevel: (level: RiskLevel) => void;
  isAuthenticated: boolean;
  checkIns: CheckInEntry[];
  addCheckIn: (checkIn: Omit<CheckInEntry, 'id' | 'userId' | 'createdAt'>) => void;
  trendData: TrendDataPoint[];
  emergencyContact: string;
  setEmergencyContact: (contact: string) => void;
  logout: () => void;
  calculateRiskLevel: () => void;
  getCheckInStats: () => {
    checkInsThisWeek: number;
    currentStreak: number;
    longestStreak: number;
  };
  getMoodHistory: () => Array<{ date: string; mood: 'great' | 'good' | 'okay' | 'low' | 'struggling' }>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => 
    getLocalStorage<User | null>(LOCAL_STORAGE_KEYS.USER_SESSION, null)
  );
  const [consentPreferences, setConsentPreferences] = useState<ConsentPreferences | null>(() =>
    getLocalStorage<ConsentPreferences | null>(LOCAL_STORAGE_KEYS.CONSENT_PREFERENCES, null)
  );
  const [currentRiskLevel, setCurrentRiskLevel] = useState<RiskLevel>(() =>
    getLocalStorage<RiskLevel>('sentinel_risk_level', 'green')
  );
  const [checkIns, setCheckIns] = useState<CheckInEntry[]>(() =>
    getLocalStorage<CheckInEntry[]>('sentinel_check_ins', [])
  );
  const [emergencyContact, setEmergencyContact] = useState<string>(() =>
    getLocalStorage<string>('sentinel_emergency_contact', '')
  );

  const isAuthenticated = user !== null;

  // Persist user to localStorage
  useEffect(() => {
    if (user) {
      setLocalStorage(LOCAL_STORAGE_KEYS.USER_SESSION, user);
    } else {
      removeLocalStorage(LOCAL_STORAGE_KEYS.USER_SESSION);
    }
  }, [user]);

  // Persist consent preferences
  useEffect(() => {
    if (consentPreferences) {
      setLocalStorage(LOCAL_STORAGE_KEYS.CONSENT_PREFERENCES, consentPreferences);
    }
  }, [consentPreferences]);

  // Persist check-ins
  useEffect(() => {
    setLocalStorage('sentinel_check_ins', checkIns);
  }, [checkIns]);

  // Persist risk level
  useEffect(() => {
    setLocalStorage('sentinel_risk_level', currentRiskLevel);
  }, [currentRiskLevel]);

  // Persist emergency contact
  useEffect(() => {
    setLocalStorage('sentinel_emergency_contact', emergencyContact);
  }, [emergencyContact]);

  // Add a new check-in
  const addCheckIn = (checkIn: Omit<CheckInEntry, 'id' | 'userId' | 'createdAt'>) => {
    if (!user) return;

    const newCheckIn: CheckInEntry = {
      ...checkIn,
      id: `check-in-${Date.now()}`,
      userId: user.id,
      createdAt: new Date().toISOString(),
      analyzedAt: new Date().toISOString(),
      riskScore: Math.floor(Math.random() * 30) + 70, // Simulated score 70-100
    };

    setCheckIns(prev => [newCheckIn, ...prev]);
    setUser(prev => prev ? { ...prev, totalCheckIns: prev.totalCheckIns + 1 } : null);
    
    // Recalculate risk level after adding check-in
    setTimeout(() => calculateRiskLevel(), 100);
  };

  // Calculate risk level based on recent check-ins
  const calculateRiskLevel = () => {
    if (checkIns.length === 0) {
      setCurrentRiskLevel('green');
      return;
    }

    // Get last 7 check-ins
    const recentCheckIns = checkIns.slice(0, 7);
    const avgScore = recentCheckIns.reduce((sum, ci) => sum + (ci.riskScore || 85), 0) / recentCheckIns.length;

    // Calculate trend (declining scores indicate increased risk)
    let newRiskLevel: RiskLevel;
    if (avgScore >= 85) {
      newRiskLevel = 'green';
    } else if (avgScore >= 75) {
      newRiskLevel = 'yellow';
    } else if (avgScore >= 65) {
      newRiskLevel = 'orange';
    } else {
      newRiskLevel = 'red';
    }

    setCurrentRiskLevel(newRiskLevel);
  };

  // Generate trend data from check-ins
  const trendData: TrendDataPoint[] = (() => {
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Today'];
    const last7Days = days.map((day, index) => {
      const date = new Date();
      date.setDate(date.getDate() - (6 - index));
      
      // Find check-ins for this day
      const dayCheckIns = checkIns.filter(ci => {
        const checkInDate = new Date(ci.createdAt);
        return checkInDate.toDateString() === date.toDateString();
      });

      // Calculate average score for the day
      const score = dayCheckIns.length > 0
        ? dayCheckIns.reduce((sum, ci) => sum + (ci.riskScore || 85), 0) / dayCheckIns.length
        : index === 6 ? (checkIns[0]?.riskScore || 85) : 85 - (6 - index) * 2; // Simulate decline

      return {
        day,
        score: Math.round(score),
        date: date.toISOString().split('T')[0],
      };
    });

    return last7Days;
  })();

  // Logout function
  const logout = () => {
    setUser(null);
    removeLocalStorage(LOCAL_STORAGE_KEYS.USER_SESSION);
  };

  // Calculate check-in statistics
  const getCheckInStats = () => {
    const now = new Date();
    const oneWeekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    
    // Count check-ins in the last 7 days
    const checkInsThisWeek = checkIns.filter(ci => {
      const checkInDate = new Date(ci.createdAt);
      return checkInDate >= oneWeekAgo;
    }).length;

    // Calculate current streak
    let currentStreak = 0;
    const sortedCheckIns = [...checkIns].sort((a, b) => 
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    for (let i = 0; i < sortedCheckIns.length; i++) {
      const checkInDate = new Date(sortedCheckIns[i].createdAt);
      checkInDate.setHours(0, 0, 0, 0);
      
      const daysDiff = Math.floor((today.getTime() - checkInDate.getTime()) / (1000 * 60 * 60 * 24));
      
      if (daysDiff === currentStreak) {
        currentStreak++;
      } else if (daysDiff > currentStreak) {
        break;
      }
    }

    // Calculate longest streak (simplified - just use total for now)
    const longestStreak = Math.max(currentStreak, Math.min(checkIns.length, 30));

    return {
      checkInsThisWeek,
      currentStreak,
      longestStreak,
    };
  };

  // Get mood history for last 7 days
  const getMoodHistory = () => {
    const history: Array<{ date: string; mood: 'great' | 'good' | 'okay' | 'low' | 'struggling' }> = [];
    
    for (let i = 6; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      date.setHours(0, 0, 0, 0);
      
      const dateStr = date.toISOString().split('T')[0];
      
      // Find check-ins for this day with mood
      const dayCheckIn = checkIns.find(ci => {
        const checkInDate = new Date(ci.createdAt);
        checkInDate.setHours(0, 0, 0, 0);
        return checkInDate.toISOString().split('T')[0] === dateStr && ci.mood;
      });
      
      if (dayCheckIn && dayCheckIn.mood) {
        history.push({ date: dateStr, mood: dayCheckIn.mood });
      }
    }
    
    return history;
  };

  const value: AppContextType = {
    user,
    setUser,
    consentPreferences,
    setConsentPreferences,
    currentRiskLevel,
    setCurrentRiskLevel,
    isAuthenticated,
    checkIns,
    addCheckIn,
    trendData,
    emergencyContact,
    setEmergencyContact,
    logout,
    calculateRiskLevel,
    getCheckInStats,
    getMoodHistory,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
