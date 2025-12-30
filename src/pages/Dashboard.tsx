import { useNavigate } from 'react-router-dom';
import { TrendingUp, TrendingDown, AlertCircle, Calendar } from 'lucide-react';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { Layout } from '../components/Layout';

type RiskLevel = 'green' | 'yellow' | 'orange' | 'red';

export function Dashboard() {
  const navigate = useNavigate();

  const currentRiskLevel: RiskLevel = 'yellow';

  const trendData = [
    { day: 'Mon', score: 85 },
    { day: 'Tue', score: 82 },
    { day: 'Wed', score: 78 },
    { day: 'Thu', score: 75 },
    { day: 'Fri', score: 72 },
    { day: 'Sat', score: 70 },
    { day: 'Today', score: 68 },
  ];

  const factorsContributing = [
    'Decreased engagement in daily check-ins over the past 3 days',
    'Voice analysis shows subtle changes in tone and energy levels',
    'Response patterns indicate potential social withdrawal',
    'Writing style has become more introspective and less descriptive',
  ];

  const riskConfig = {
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
  const maxScore = Math.max(...trendData.map((d) => d.score));
  const minScore = Math.min(...trendData.map((d) => d.score));

  return (
    <Layout showNav>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">
            Your Dashboard
          </h1>
          <p className="text-slate-600">
            Overview of your emotional well-being patterns
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 mb-6">
          <Card className="lg:col-span-1">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-slate-900">
                Current Status
              </h2>
              <div className={`w-3 h-3 rounded-full ${currentConfig.dotColor} animate-pulse`}></div>
            </div>

            <div className={`rounded-lg border-2 p-4 mb-4 ${currentConfig.color}`}>
              <div className="text-2xl font-bold mb-1">
                {currentConfig.label}
              </div>
              <div className="text-sm">
                {currentConfig.message}
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-slate-600">Last check-in:</span>
                <span className="font-medium text-slate-900">2 hours ago</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-600">Streak:</span>
                <span className="font-medium text-slate-900">7 days</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-600">Total entries:</span>
                <span className="font-medium text-slate-900">42</span>
              </div>
            </div>
          </Card>

          <Card className="lg:col-span-2">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-slate-900">
                7-Day Trend
              </h2>
              <div className="flex items-center gap-2 text-sm text-slate-600">
                <Calendar className="w-4 h-4" />
                <span>Past week</span>
              </div>
            </div>

            <div className="relative h-48 mb-4">
              <div className="absolute inset-0 flex items-end justify-between gap-2">
                {trendData.map((data, index) => {
                  const height = ((data.score - minScore) / (maxScore - minScore)) * 100;
                  const isToday = data.day === 'Today';
                  return (
                    <div key={data.day} className="flex-1 flex flex-col items-center gap-2">
                      <div className="flex-1 flex items-end w-full">
                        <div
                          className={`w-full rounded-t-lg transition-all ${
                            isToday ? 'bg-slate-700' : 'bg-slate-300'
                          }`}
                          style={{ height: `${height}%` }}
                        />
                      </div>
                      <div className="text-xs text-slate-600 font-medium">
                        {data.day}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-slate-200">
              <div className="flex items-center gap-2">
                <TrendingDown className="w-5 h-5 text-orange-600" />
                <span className="text-sm text-slate-700">
                  <span className="font-semibold">17-point</span> decrease over 7 days
                </span>
              </div>
            </div>
          </Card>
        </div>

        <Card className="mb-6">
          <div className="flex items-start gap-3 mb-4">
            <AlertCircle className="w-5 h-5 text-slate-700 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <h2 className="text-lg font-semibold text-slate-900 mb-2">
                Why did my score change?
              </h2>
              <p className="text-sm text-slate-600 mb-4">
                These factors contributed to your current status. Remember, these are indicators, not judgments.
              </p>
            </div>
          </div>

          <ul className="space-y-3">
            {factorsContributing.map((factor, index) => (
              <li key={index} className="flex items-start gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-slate-400 mt-2 flex-shrink-0"></div>
                <span className="text-slate-700">{factor}</span>
              </li>
            ))}
          </ul>
        </Card>

        {currentRiskLevel !== 'green' && (
          <Card className="bg-gradient-to-r from-slate-50 to-blue-50 border-blue-200">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <h3 className="font-semibold text-slate-900 mb-1">
                  Recommended Actions
                </h3>
                <p className="text-sm text-slate-600">
                  Based on your current status, we suggest reviewing personalized support options.
                </p>
              </div>
              <Button onClick={() => navigate('/intervention')}>
                View Suggestions
              </Button>
            </div>
          </Card>
        )}
      </div>
    </Layout>
  );
}
