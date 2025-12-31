import { Lightbulb, Heart, Brain, Smile } from 'lucide-react';
import { Card } from './Card';

export function WellnessTips() {
  const tips = [
    {
      icon: Brain,
      title: 'Practice Mindfulness',
      description: 'Take 5 minutes today to focus on your breath and be present in the moment.',
      color: 'text-blue-700',
      bgColor: 'bg-blue-50',
    },
    {
      icon: Heart,
      title: 'Connect with Others',
      description: 'Reach out to a friend or loved one. Social connection is vital for mental health.',
      color: 'text-green-700',
      bgColor: 'bg-green-50',
    },
    {
      icon: Smile,
      title: 'Celebrate Small Wins',
      description: 'Acknowledge your progress, no matter how small. Every step forward matters.',
      color: 'text-yellow-700',
      bgColor: 'bg-yellow-50',
    },
    {
      icon: Lightbulb,
      title: 'Set Boundaries',
      description: "It's okay to say no. Protecting your energy is an act of self-care.",
      color: 'text-purple-700',
      bgColor: 'bg-purple-50',
    },
  ];

  return (
    <Card>
      <div className="flex items-center gap-2.5 mb-5">
        <div className="bg-[#F5F2EC] p-2 rounded-lg">
          <Lightbulb className="w-5 h-5 text-[#8C7864]" />
        </div>
        <h2 className="text-lg font-bold text-[#4E4034]">Wellness Tips</h2>
      </div>

      <div className="space-y-3">
        {tips.map((tip, index) => {
          const Icon = tip.icon;
          return (
            <div
              key={index}
              className={`${tip.bgColor} rounded-lg p-4 border-l-4 border-current ${tip.color} transition-all hover:shadow-sm`}
            >
              <div className="flex items-start gap-3">
                <Icon className={`w-5 h-5 ${tip.color} flex-shrink-0 mt-0.5`} />
                <div>
                  <h3 className="font-semibold text-gray-900 text-sm mb-1.5">
                    {tip.title}
                  </h3>
                  <p className="text-sm text-gray-700 leading-relaxed">{tip.description}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
