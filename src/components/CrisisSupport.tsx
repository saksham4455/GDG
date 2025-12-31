import { Phone, MessageCircle, Heart, ExternalLink } from 'lucide-react';
import { Button } from './Button';
import { Card } from './Card';

export function CrisisSupport() {
  const resources = [
    {
      icon: Phone,
      name: 'National Suicide Prevention Lifeline',
      number: '988',
      description: '24/7 free and confidential support',
      action: 'tel:988',
      color: 'text-red-700',
      bgColor: 'bg-red-50',
    },
    {
      icon: MessageCircle,
      name: 'Crisis Text Line',
      number: 'Text HELLO to 741741',
      description: 'Free 24/7 crisis support via text',
      action: 'sms:741741?body=HELLO',
      color: 'text-blue-700',
      bgColor: 'bg-blue-50',
    },
    {
      icon: Heart,
      name: 'Veterans Crisis Line',
      number: '1-800-273-8255 (Press 1)',
      description: 'Specialized support for veterans',
      action: 'tel:18002738255',
      color: 'text-green-700',
      bgColor: 'bg-green-50',
    },
  ];

  return (
    <Card className="border-red-300 shadow-md">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-[#4E4034] mb-2 flex items-center gap-2">
          <Phone className="w-6 h-6 text-red-600" />
          Need Immediate Help?
        </h2>
        <p className="text-[#8C7864] text-base">
          If you're in crisis, please reach out. You don't have to face this alone.
        </p>
      </div>

      <div className="space-y-3">
        {resources.map((resource) => {
          const Icon = resource.icon;
          return (
            <div
              key={resource.name}
              className={`${resource.bgColor} rounded-xl p-5 border-2 border-current ${resource.color} transition-all hover:shadow-md`}
            >
              <div className="flex items-start gap-4">
                <div className={`${resource.bgColor} p-2 rounded-lg`}>
                  <Icon className={`w-6 h-6 ${resource.color} flex-shrink-0`} />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-gray-900 mb-1 text-base">
                    {resource.name}
                  </h3>
                  <p className="text-xl sm:text-2xl font-bold mb-2">{resource.number}</p>
                  <p className="text-sm text-gray-700 mb-4">{resource.description}</p>
                  <a href={resource.action} className="inline-block">
                    <Button size="sm" variant="primary" className="shadow-sm">
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Connect Now
                    </Button>
                  </a>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-6 pt-6 border-t-2 border-[#D9D2C6]">
        <p className="text-sm text-[#4E4034] text-center font-medium">
          If you're experiencing a medical emergency, call <strong className="text-red-600">911</strong> immediately
        </p>
      </div>
    </Card>
  );
}
