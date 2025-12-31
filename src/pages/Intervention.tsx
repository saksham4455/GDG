import { useState } from 'react';
import { Heart, Users, Phone, CheckCircle, Wind, ArrowLeft } from 'lucide-react';import { useNavigate } from 'react-router-dom';import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { Layout } from '../components/Layout';
import { BreathingExercise } from '../components/BreathingExercise';
import { CrisisSupport } from '../components/CrisisSupport';
import { useApp } from '../context/AppContext';

export function Intervention() {
  const navigate = useNavigate();
  const { currentRiskLevel } = useApp();
  const [completedActions, setCompletedActions] = useState<string[]>([]);

  const interventionContent = {
    green: {
      title: 'Maintain Your Well-Being',
      subtitle: 'Continue your positive habits',
      actions: [
        {
          id: 'gratitude',
          icon: Heart,
          title: 'Practice Gratitude',
          description: 'Take 2 minutes to write down three things you appreciate today.',
          color: 'text-green-700',
          bgColor: 'bg-green-50',
        },
        {
          id: 'movement',
          icon: Wind,
          title: 'Mindful Movement',
          description: 'Spend 10 minutes on gentle activity: stretching, walking, or yoga.',
          color: 'text-[#8C7864]',
          bgColor: 'bg-[#F5F2EC]',
        },
        {
          id: 'social',
          icon: Users,
          title: 'Social Connection',
          description: 'Spend quality time with a friend or loved one, even just a brief chat.',
          color: 'text-[#8C7864]',
          bgColor: 'bg-[#F5F2EC]',
        },
      ],
    },
    yellow: {
      title: 'Gentle Reconnection',
      subtitle: 'Small steps to support yourself',
      actions: [
        {
          id: 'grounding',
          icon: Wind,
          title: 'Grounding Exercise',
          description: '5-4-3-2-1 technique: Name 5 things you see, 4 you can touch, 3 you hear, 2 you smell, and 1 you taste.',
          color: 'text-yellow-700',
          bgColor: 'bg-yellow-50',
        },
        {
          id: 'social',
          icon: Users,
          title: 'Reach Out',
          description: 'Send a simple message to someone you trust. It doesn\'t have to be deep—just connecting matters.',
          color: 'text-blue-700',
          bgColor: 'bg-blue-50',
        },
      ],
    },
    orange: {
      title: 'Active Support Needed',
      subtitle: 'Take action to support yourself',
      actions: [
        {
          id: 'grounding',
          icon: Wind,
          title: 'Immediate Grounding',
          description: 'Box breathing: Breathe in for 4, hold for 4, out for 4, hold for 4. Repeat 4 times.',
          color: 'text-orange-700',
          bgColor: 'bg-orange-50',
        },
        {
          id: 'social',
          icon: Users,
          title: 'Connect With Someone',
          description: 'Call or meet with a friend, family member, or trusted person. Be honest about how you\'re feeling.',
          color: 'text-blue-700',
          bgColor: 'bg-blue-50',
        },
        {
          id: 'helpline',
          icon: Phone,
          title: 'Professional Support',
          description: 'Consider reaching out to a counselor or therapist. Early support can make a significant difference.',
          color: 'text-[#8C7864]',
          bgColor: 'bg-[#F5F2EC]',
        },
      ],
    },
    red: {
      title: 'Immediate Support Required',
      subtitle: 'Please prioritize your safety and well-being',
      actions: [
        {
          id: 'helpline',
          icon: Phone,
          title: 'Crisis Support',
          description: 'National Suicide Prevention Lifeline: 988 (24/7 support)',
          color: 'text-red-700',
          bgColor: 'bg-red-50',
        },
        {
          id: 'professional',
          icon: Heart,
          title: 'Contact Your Healthcare Provider',
          description: 'Reach out to your therapist, doctor, or mental health professional immediately.',
          color: 'text-[#8C7864]',
          bgColor: 'bg-[#F5F2EC]',
        },
        {
          id: 'emergency',
          icon: Phone,
          title: 'Emergency Services',
          description: 'If you\'re in immediate danger, call 911 or go to your nearest emergency room.',
          color: 'text-red-700',
          bgColor: 'bg-red-50',
        },
      ],
    },
  };

  const content = interventionContent[currentRiskLevel];

  const handleActionComplete = (actionId: string) => {
    if (completedActions.includes(actionId)) {
      setCompletedActions(completedActions.filter((id) => id !== actionId));
    } else {
      setCompletedActions([...completedActions, actionId]);
    }
  };

  return (
    <Layout showNav>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <div className="mb-6">
          <Button
            variant="outline"
            onClick={() => navigate('/dashboard')}
            className="flex items-center gap-2 hover:scale-105 transition-transform"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </Button>
        </div>

        {/* Page Header */}
        <div className="mb-8 text-center space-y-2 animate-fade-in">
          <h1 className="text-4xl font-bold text-[#4E4034]">
            {content.title}
          </h1>
          <p className="text-lg text-[#8C7864]">
            {content.subtitle}
          </p>
        </div>

        {currentRiskLevel === 'red' && (
          <div className="bg-red-50 border-2 border-red-200 rounded-lg p-6 mb-6">
            <div className="flex items-start gap-3">
              <Phone className="w-6 h-6 text-red-700 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="text-lg font-semibold text-red-900 mb-2">
                  Your safety is the top priority
                </h3>
                <p className="text-red-800 mb-3">
                  If you're experiencing thoughts of self-harm or suicide, please reach out for help immediately. You don't have to go through this alone.
                </p>
                <div className="space-y-2 text-sm">
                  <div className="font-semibold text-red-900">Crisis Resources:</div>
                  <div className="text-red-800">National Suicide Prevention Lifeline: <span className="font-bold">988</span></div>
                  <div className="text-red-800">Crisis Text Line: Text <span className="font-bold">HELLO</span> to <span className="font-bold">741741</span></div>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="space-y-4 mb-8">
          {content.actions.map((action) => {
            const Icon = action.icon;
            const isCompleted = completedActions.includes(action.id);

            return (
              <Card key={action.id} className={`transition-all ${isCompleted ? 'ring-2 ring-green-500' : ''}`}>
                <div className="flex items-start gap-4">
                  <div className={`${action.bgColor} p-3 rounded-lg flex-shrink-0`}>
                    <Icon className={`w-6 h-6 ${action.color}`} />
                  </div>

                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-[#4E4034] mb-2">
                      {action.title}
                    </h3>
                    <p className="text-[#8C7864] mb-4">
                      {action.description}
                    </p>

                    <Button
                      onClick={() => handleActionComplete(action.id)}
                      variant={isCompleted ? 'secondary' : 'outline'}
                      size="sm"
                    >
                      {isCompleted ? (
                        <>
                          <CheckCircle className="w-4 h-4 mr-2" />
                          Completed
                        </>
                      ) : (
                        'Mark as Done'
                      )}
                    </Button>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        <Card className="bg-blue-50 border-blue-200">
          <div className="flex items-start gap-3">
            <Heart className="w-5 h-5 text-blue-700 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-blue-900 mb-1">
                Remember
              </h3>
              <p className="text-sm text-blue-800">
                Taking action, no matter how small, is a sign of strength. These suggestions are here to support you, not to add pressure. Go at your own pace.
              </p>
            </div>
          </div>
        </Card>

        {(currentRiskLevel === 'orange' || currentRiskLevel === 'yellow') && (
          <Card>
            <h3 className="text-lg font-semibold text-[#4E4034] mb-4">
              Guided Breathing Exercise
            </h3>
            <BreathingExercise />
          </Card>
        )}

        {(currentRiskLevel === 'orange' || currentRiskLevel === 'red') && (
          <CrisisSupport />
        )}
      </div>
    </Layout>
  );
}
