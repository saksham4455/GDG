import { Target, TrendingUp, Calendar } from 'lucide-react';
import { Card } from './Card';
import { useApp } from '../context/AppContext';

export function ProgressTracker() {
  const { getCheckInStats } = useApp();
  const stats = getCheckInStats();
  const checkInGoal = 7;
  const progressPercentage = Math.min((stats.checkInsThisWeek / checkInGoal) * 100, 100);

  return (
    <Card>
      <h3 className="text-lg font-semibold text-[#4E4034] mb-4">
        Your Progress
      </h3>

      {/* Weekly Goal */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <Target className="w-4 h-4 text-[#8C7864]" />
            <span className="text-sm font-medium text-[#4E4034]">
              Weekly Check-In Goal
            </span>
          </div>
          <span className="text-sm font-semibold text-[#8C7864]">
            {stats.checkInsThisWeek} / {checkInGoal}
          </span>
        </div>
        
        <div className="w-full bg-[#D9D2C6] rounded-full h-2.5 overflow-hidden">
          <div
            className="bg-[#8C7864] h-2.5 rounded-full transition-all duration-500"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>
        
        {stats.checkInsThisWeek >= checkInGoal && (
          <p className="text-sm text-green-700 font-medium mt-2">
            🎉 Goal achieved! Great work!
          </p>
        )}
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-[#F5F2EC] rounded-lg p-4">
          <div className="flex items-center gap-2 mb-1">
            <TrendingUp className="w-4 h-4 text-[#8C7864]" />
            <span className="text-xs font-medium text-[#8C7864]">
              Current Streak
            </span>
          </div>
          <p className="text-2xl font-bold text-[#4E4034]">
            {stats.currentStreak}
          </p>
          <p className="text-xs text-[#8C7864]">days</p>
        </div>

        <div className="bg-[#F5F2EC] rounded-lg p-4">
          <div className="flex items-center gap-2 mb-1">
            <Calendar className="w-4 h-4 text-[#8C7864]" />
            <span className="text-xs font-medium text-[#8C7864]">
              Longest Streak
            </span>
          </div>
          <p className="text-2xl font-bold text-[#4E4034]">
            {stats.longestStreak}
          </p>
          <p className="text-xs text-[#8C7864]">days</p>
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-[#D9D2C6]">
        <p className="text-xs text-[#8C7864] text-center">
          Consistency is key to understanding your patterns
        </p>
      </div>
    </Card>
  );
}
