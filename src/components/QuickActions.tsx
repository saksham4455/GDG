import { useNavigate } from 'react-router-dom';
import { MessageSquare, User, BarChart3, Heart } from 'lucide-react';
import { Card } from './Card';

export function QuickActions() {
  const navigate = useNavigate();

  const actions = [
    {
      icon: MessageSquare,
      label: 'New Check-In',
      description: 'Record how you feel',
      color: 'bg-blue-100 text-blue-700',
      onClick: () => navigate('/check-in'),
    },
    {
      icon: User,
      label: 'Profile',
      description: 'Manage your account',
      color: 'bg-purple-100 text-purple-700',
      onClick: () => navigate('/profile'),
    },
    {
      icon: BarChart3,
      label: 'Insights',
      description: 'View your patterns',
      color: 'bg-green-100 text-green-700',
      onClick: () => window.scrollTo({ top: 0, behavior: 'smooth' }),
    },
    {
      icon: Heart,
      label: 'Self-Care',
      description: 'Wellness resources',
      color: 'bg-pink-100 text-pink-700',
      onClick: () => navigate('/intervention'),
    },
  ];

  return (
    <Card>
      <div className="flex items-center gap-2.5 mb-5">
        <div className="bg-[#F5F2EC] p-2 rounded-lg">
          <BarChart3 className="w-5 h-5 text-[#8C7864]" />
        </div>
        <h3 className="text-lg font-bold text-[#4E4034]">
          Quick Actions
        </h3>
      </div>
      
      <div className="grid grid-cols-2 gap-3">
        {actions.map((action) => {
          const Icon = action.icon;
          return (
            <button
              key={action.label}
              onClick={action.onClick}
              className="flex flex-col items-center justify-center p-5 rounded-xl border-2 border-[#D9D2C6] hover:border-[#B7A996] hover:bg-[#F5F2EC] hover:shadow-md transition-all group min-h-[140px]"
            >
              <div className={`w-14 h-14 rounded-full ${action.color} flex items-center justify-center mb-3 group-hover:scale-110 transition-transform shadow-sm`}>
                <Icon className="w-7 h-7" />
              </div>
              <div className="text-sm font-bold text-[#4E4034] mb-1">
                {action.label}
              </div>
              <div className="text-xs text-[#8C7864] text-center">
                {action.description}
              </div>
            </button>
          );
        })}
      </div>
    </Card>
  );
}
