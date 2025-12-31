import { Sun, Smile, Meh, Frown, CloudRain } from 'lucide-react';
import { Card } from './Card';
import type { MoodType } from './MoodSelector';
import { useApp } from '../context/AppContext';

const moodConfig: Record<MoodType, { icon: typeof Sun; color: string; label: string }> = {
  great: { icon: Sun, color: 'text-yellow-500', label: 'Great' },
  good: { icon: Smile, color: 'text-green-500', label: 'Good' },
  okay: { icon: Meh, color: 'text-blue-500', label: 'Okay' },
  low: { icon: Frown, color: 'text-orange-500', label: 'Low' },
  struggling: { icon: CloudRain, color: 'text-red-500', label: 'Struggling' },
};

export function MoodHistory() {
  const { getMoodHistory } = useApp();
  const moodEntries = getMoodHistory();

  // Generate last 7 days
  const getLast7Days = () => {
    const days: Array<{ label: string; date: string }> = [];
    const today = new Date();
    for (let i = 6; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      days.push({
        label: date.toLocaleDateString('en-US', { weekday: 'short' }),
        date: date.toISOString().split('T')[0],
      });
    }
    return days;
  };

  const days = getLast7Days();

  return (
    <Card>
      <h3 className="text-lg font-semibold text-[#4E4034] mb-4">
        Mood This Week
      </h3>
      
      <div className="grid grid-cols-7 gap-2">
        {days.map((day) => {
          const entry = moodEntries.find(e => e.date === day.date);
          const Icon = entry ? moodConfig[entry.mood].icon : Meh;
          const color = entry ? moodConfig[entry.mood].color : 'text-[#D9D2C6]';
          
          return (
            <div key={day.date} className="text-center">
              <div className="text-xs font-medium text-[#8C7864] mb-2">
                {day.label}
              </div>
              <div className={`flex items-center justify-center w-full h-12 rounded-lg ${
                entry ? 'bg-[#F5F2EC] ring-2 ring-[#D9D2C6]' : 'bg-gray-100'
              }`}>
                <Icon className={`w-6 h-6 ${color}`} />
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-4 pt-4 border-t border-[#D9D2C6]">
        <div className="flex flex-wrap gap-3 text-xs">
          {Object.entries(moodConfig).map(([mood, config]) => {
            const Icon = config.icon;
            return (
              <div key={mood} className="flex items-center gap-1.5">
                <Icon className={`w-3.5 h-3.5 ${config.color}`} />
                <span className="text-[#8C7864]">{config.label}</span>
              </div>
            );
          })}
        </div>
      </div>
    </Card>
  );
}
