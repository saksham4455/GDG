/**
 * TypeScript type definitions for the application
 */

export type RiskLevel = 'green' | 'yellow' | 'orange' | 'red';

export interface User {
  id: string;
  email: string;
  name?: string;
  createdAt: string;
  lastLogin?: string;
  totalCheckIns: number;
}

export interface ConsentPreferences {
  textAnalysis: boolean;
  voiceAnalysis: boolean;
  trendTracking: boolean;
  acknowledgeNoDiagnosis: boolean;
  acknowledgeDataOwnership: boolean;
}

export interface CheckInEntry {
  id: string;
  userId: string;
  type: 'text' | 'voice' | 'both';
  mood?: 'great' | 'good' | 'okay' | 'low' | 'struggling';
  textContent?: string;
  voiceRecordingUrl?: string;
  voiceDuration?: number;
  createdAt: string;
  analyzedAt?: string;
  riskScore?: number;
}

export interface TrendDataPoint {
  day: string;
  score: number;
  date: string;
}

export interface RiskConfig {
  color: string;
  dotColor: string;
  label: string;
  message: string;
}

export interface InterventionAction {
  id: string;
  icon: any; // lucide-react icon component
  title: string;
  description: string;
  color: string;
  bgColor: string;
}

export interface SessionSummary {
  date: string;
  type: string;
  status: string;
}

export interface NavItem {
  icon: any; // lucide-react icon component
  label: string;
  path: string;
}
