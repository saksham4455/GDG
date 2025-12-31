import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertCircle } from 'lucide-react';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { Layout } from '../components/Layout';
import { WellnessTips } from '../components/WellnessTips';
import { CrisisSupport } from '../components/CrisisSupport';
import { MoodHistory } from '../components/MoodHistory';
import { QuickActions } from '../components/QuickActions';
import { JournalPrompts } from '../components/JournalPrompts';
import { InsightsGraph } from '../components/InsightsGraph';
import type { RiskLevel, RiskConfig } from '../types';
import { useApp } from '../context/AppContext';
import { formatDate, getGreeting } from '../lib/utils';

export function Dashboard() {
  const navigate = useNavigate();
  const { user, currentRiskLevel, trendData, checkIns, calculateRiskLevel } = useApp();

  useEffect(() => {
    calculateRiskLevel();
  }, [checkIns]);

  const riskConfig: Record<RiskLevel, RiskConfig> = {
    green: {
      color: 'bg-green-100 text-green-800 border-green-300',
      dotColor: 'bg-green-500',
      label: 'Stable',
      message: 'Your patterns are consistent and stable. Keep up your regular check-ins.',
    },
    yellow: {
      color: 'bg-yellow-100 text-yellow-800 border-yellow-300',
      dotColor: 'bg-yellow-500',
      label: 'Monitoring',
      message: 'Some changes detected. This is normal, but stay mindful of your well-being.',
    },
    orange: {
      color: 'bg-orange-100 text-orange-800 border-orange-300',
      dotColor: 'bg-orange-500',
      label: 'Attention Needed',
      message: 'Noticeable shifts in your patterns. Consider reaching out to someone you trust.',
    },
    red: {
      color: 'bg-red-100 text-red-800 border-red-300',
      dotColor: 'bg-red-500',
      label: 'Immediate Support',
      message: 'Significant changes detected. Please connect with a mental health professional.',
    },
  };

  const currentConfig = riskConfig[currentRiskLevel];
  const scoreChange = trendData.length >= 2 ? trendData[trendData.length - 1].score - trendData[0].score : 0;

  // Dynamic factors based on actual check-ins
  const factorsContributing = (() => {
    const factors: string[] = [];
    
    if (checkIns.length < 3) {
      factors.push('Limited check-in data available for comprehensive analysis');
    }
    
    if (checkIns.length > 0 && checkIns.length < 7) {
      factors.push(`Only ${checkIns.length} check-in${checkIns.length === 1 ? '' : 's'} recorded in the past week`);
    }
    
    if (scoreChange < -10) {
      factors.push('Noticeable decline in emotional well-being scores over the past week');
    }
    
    if (checkIns.filter(ci => ci.type === 'voice' || ci.type === 'both').length === 0) {
      factors.push('No voice recordings analyzed recently');
    }
    
    const textCheckIns = checkIns.filter(ci => ci.type === 'text' || ci.type === 'both');
    if (textCheckIns.length > 0) {
      factors.push('Written response patterns show consistent engagement');
    }

    if (currentRiskLevel !== 'green') {
      factors.push('Risk indicators suggest monitoring and self-care may be beneficial');
    }

    if (factors.length === 0) {
      factors.push('Maintaining stable patterns - keep up regular check-ins');
    }

    return factors;
  })();

  const lastCheckIn = checkIns.length > 0 ? checkIns[0] : null;
  const streak = Math.min(checkIns.length, 30); // Simplified streak calculation

  // Check if user is new (first day)
  const isNewUser = checkIns.length === 0;
  const userName = user?.name || user?.email?.split('@')[0] || 'there';

  return (
    <Layout showNav>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Personalized Welcome Banner */}
        <div className="mb-8 animate-fade-in">
          <h1 className="text-4xl font-bold text-[#4E4034] mb-2">
            {getGreeting()}, {userName}! 👋
          </h1>
          <p className="text-lg text-[#8C7864]">
            {isNewUser 
              ? "Welcome to SENTINEL! Start your first check-in to begin tracking your emotional well-being."
              : checkIns.length < 7
              ? `You've completed ${checkIns.length} check-in${checkIns.length === 1 ? '' : 's'}. Keep going to build your wellness journey!`
              : "Overview of your emotional well-being patterns"
            }
          </p>
          {lastCheckIn && (
            <p className="text-sm text-[#8C7864] mt-2">
              Last check-in: {new Date(lastCheckIn.createdAt).toLocaleDateString() === new Date().toLocaleDateString()
                ? 'Today at ' + new Date(lastCheckIn.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                : formatDate(lastCheckIn.createdAt)}
            </p>
          )}
        </div>

        <div className="grid lg:grid-cols-3 gap-6 mb-6">
          <Card className="lg:col-span-1">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-[#4E4034]">
                Current Status
              </h2>
              <div className={`w-3 h-3 rounded-full ${currentConfig.dotColor} animate-pulse shadow-lg`}
                style={{
                  boxShadow: `0 0 10px ${currentConfig.dotColor.includes('green') ? '#22c55e' : currentConfig.dotColor.includes('yellow') ? '#eab308' : currentConfig.dotColor.includes('orange') ? '#f97316' : '#ef4444'}`,
                }}
              ></div>
            </div>

            <div className={`rounded-lg border-2 p-4 mb-4 ${currentConfig.color} transition-all duration-500 hover:shadow-lg animate-slide-up`}>
              <div className="text-2xl font-bold mb-1">
                {currentConfig.label}
              </div>
              <div className="text-sm">
                {currentConfig.message}
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-[#8C7864]">Last check-in:</span>
                <span className="font-medium text-[#4E4034]">
                  {lastCheckIn 
                    ? new Date(lastCheckIn.createdAt).toLocaleDateString() === new Date().toLocaleDateString()
                      ? 'Today'
                      : formatDate(lastCheckIn.createdAt)
                    : 'No check-ins yet'
                  }
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-[#8C7864]">Streak:</span>
                <span className="font-medium text-[#4E4034]">{streak} day{streak !== 1 ? 's' : ''}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-[#8C7864]">Total entries:</span>
                <span className="font-bold text-[#4E4034] bg-[#D9D2C6] px-2 py-0.5 rounded-full">{checkIns.length}</span>
              </div>
            </div>
          </Card>

          <InsightsGraph 
            trendData={trendData} 
            currentRiskLevel={currentRiskLevel}
          />  
        </div>

        {/* New User Welcome Card */}
        {isNewUser && (
          <Card className="mb-6 bg-gradient-to-r from-[#F5F2EC] to-white border-2 border-[#B7A996] animate-slide-up">
            <div className="text-center py-6">
              <div className="mb-4">
                <div className="inline-block bg-[#B7A996] p-4 rounded-full shadow-lg">
                  <AlertCircle className="w-8 h-8 text-white" />
                </div>
              </div>
              <h2 className="text-2xl font-bold text-[#4E4034] mb-3">
                Welcome to Your Mental Health Journey! 🌟
              </h2>
              <p className="text-[#8C7864] mb-6 max-w-2xl mx-auto">
                You're taking an important step by joining SENTINEL. Start by completing your first check-in to help us understand your baseline emotional well-being.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  onClick={() => navigate('/checkin')}
                  className="bg-[#8C7864] hover:bg-[#4E4034] text-white shadow-md hover:shadow-xl transition-all"
                >
                  Complete First Check-In
                </Button>
                <Button
                  variant="outline"
                  onClick={() => navigate('/profile')}
                  className="border-2 border-[#B7A996]"
                >
                  Set Up Profile
                </Button>
              </div>
            </div>
          </Card>
        )}

        <Card className="mb-6">
          <div className="flex items-start gap-3 mb-4">
            <AlertCircle className="w-5 h-5 text-[#8C7864] flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <h2 className="text-lg font-semibold text-[#4E4034] mb-2">
                Why did my score change?
              </h2>
              <p className="text-sm text-[#8C7864] mb-4">
                These factors contributed to your current status. Remember, these are indicators, not judgments.
              </p>
            </div>
          </div>

          <ul className="space-y-3">
            {factorsContributing.map((factor, index) => (
              <li key={index} className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-[#B7A996] mt-2 flex-shrink-0"></div>
                <span className="text-[#8C7864]">{factor}</span>
              </li>
            ))}
          </ul>
        </Card>

        {currentRiskLevel !== 'green' && (
          <Card className="bg-gradient-to-r from-[#F5F2EC] to-blue-50 border-blue-200">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <h3 className="font-semibold text-[#4E4034] mb-1">
                  Recommended Actions
                </h3>
                <p className="text-sm text-[#8C7864]">
                  Based on your current status, we suggest reviewing personalized support options.
                </p>
              </div>
              <Button onClick={() => navigate('/intervention')}>
                View Suggestions
              </Button>
            </div>
          </Card>
        )}

        <div className="grid md:grid-cols-2 gap-6 mt-6">
          <MoodHistory />
          <QuickActions />
        </div>

        <div className="grid md:grid-cols-2 gap-6 mt-6">
          <JournalPrompts />
          <WellnessTips />
        </div>

        {(currentRiskLevel === 'orange' || currentRiskLevel === 'red') && (
          <div className="mt-6">
            <CrisisSupport />
          </div>
        )}
      </div>
    </Layout>
  );
}
