import { Smile, Meh, Frown, CloudRain, Sun } from 'lucide-react';

export type MoodType = 'great' | 'good' | 'okay' | 'low' | 'struggling';

interface MoodSelectorProps {
  selectedMood?: MoodType;
  onMoodSelect: (mood: MoodType) => void;
}

export function MoodSelector({ selectedMood, onMoodSelect }: MoodSelectorProps) {
  const moods: { type: MoodType; icon: any; label: string; color: string }[] = [
    { type: 'great', icon: Sun, label: 'Great', color: 'text-green-600 bg-green-50 hover:bg-green-100' },
    { type: 'good', icon: Smile, label: 'Good', color: 'text-blue-600 bg-blue-50 hover:bg-blue-100' },
    { type: 'okay', icon: Meh, label: 'Okay', color: 'text-yellow-600 bg-yellow-50 hover:bg-yellow-100' },
    { type: 'low', icon: Frown, label: 'Low', color: 'text-orange-600 bg-orange-50 hover:bg-orange-100' },
    { type: 'struggling', icon: CloudRain, label: 'Struggling', color: 'text-red-600 bg-red-50 hover:bg-red-100' },
  ];

  return (
    <div className="space-y-4">
      <label className="block text-base font-semibold text-[#4E4034]">
        How are you feeling today?
      </label>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
        {moods.map((mood, index) => {
          const Icon = mood.icon;
          const isSelected = selectedMood === mood.type;
          return (
            <button
              key={mood.type}
              onClick={() => onMoodSelect(mood.type)}
              className={`flex flex-col items-center justify-center gap-2.5 p-4 rounded-xl border-2 transition-all duration-200 min-h-[100px] hover:scale-105 ${
                isSelected
                  ? `${mood.color} border-current ring-2 ring-offset-2 ring-current shadow-lg scale-105`
                  : 'border-[#D9D2C6] hover:border-[#B7A996] hover:shadow-md'
              }`}
              style={{
                animation: isSelected ? 'none' : `fadeIn 0.3s ease-out ${index * 0.1}s both`,
              }}
              type="button"
            >
              <Icon className={`w-10 h-10 transition-transform ${
                isSelected ? 'scale-110' : 'text-[#8C7864]'
              }`} />
              <span className={`text-sm font-semibold ${
                isSelected ? 'scale-105' : 'text-[#8C7864]'
              }`}>
                {mood.label}
              </span>
              {isSelected && (
                <div className="absolute top-2 right-2">
                  <div className="bg-current rounded-full p-1">
                    <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
