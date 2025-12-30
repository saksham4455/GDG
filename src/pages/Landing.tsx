import { useNavigate } from 'react-router-dom';
import { Shield, Brain, Heart, Lock } from 'lucide-react';
import { Button } from '../components/Button';
import { Layout } from '../components/Layout';

export function Landing() {
  const navigate = useNavigate();

  const features = [
    {
      icon: Brain,
      title: 'Early Detection',
      description: 'Identifies subtle patterns in communication and behavior before they escalate',
    },
    {
      icon: Heart,
      title: 'Non-Judgmental',
      description: 'A safe space to express yourself without fear of being labeled or diagnosed',
    },
    {
      icon: Lock,
      title: 'Privacy First',
      description: 'Your data belongs to you. Delete anytime, no questions asked',
    },
  ];

  return (
    <Layout>
      <div className="min-h-screen">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
          <div className="text-center mb-16">
            <div className="flex justify-center mb-6">
              <div className="bg-slate-100 p-4 rounded-2xl">
                <Shield className="w-12 h-12 text-slate-700" />
              </div>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 mb-6 leading-tight">
              Detect emotional drift before it becomes a crisis.
            </h1>

            <p className="text-xl sm:text-2xl text-slate-600 mb-12 max-w-2xl mx-auto">
              AI-powered early warning for silent depression.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <Button onClick={() => navigate('/consent')}>
                Get Started
              </Button>
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 max-w-2xl mx-auto">
              <p className="text-sm text-amber-900 font-medium">
                Not a medical diagnostic tool
              </p>
              <p className="text-sm text-amber-800 mt-1">
                SENTINEL provides early indicators only. Always consult healthcare professionals for diagnosis and treatment.
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="bg-white rounded-xl p-6 border border-slate-200 hover:border-slate-300 transition-colors"
                >
                  <div className="bg-slate-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-slate-700" />
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900 mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-slate-600">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="text-center text-sm text-slate-500">
            <p>Built with ethics, transparency, and human dignity at the core.</p>
          </div>
        </div>
      </div>
    </Layout>
  );
}
