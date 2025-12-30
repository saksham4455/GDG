import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, AlertCircle } from 'lucide-react';
import { Button } from '../components/Button';
import { Checkbox } from '../components/Checkbox';
import { Card } from '../components/Card';
import { Layout } from '../components/Layout';

export function Consent() {
  const navigate = useNavigate();
  const [textAnalysis, setTextAnalysis] = useState(false);
  const [voiceAnalysis, setVoiceAnalysis] = useState(false);
  const [trendTracking, setTrendTracking] = useState(false);
  const [acknowledgeNoDiagnosis, setAcknowledgeNoDiagnosis] = useState(false);
  const [acknowledgeDataOwnership, setAcknowledgeDataOwnership] = useState(false);

  const allConsentsGiven =
    textAnalysis &&
    voiceAnalysis &&
    trendTracking &&
    acknowledgeNoDiagnosis &&
    acknowledgeDataOwnership;

  const handleContinue = () => {
    if (allConsentsGiven) {
      navigate('/auth');
    }
  };

  return (
    <Layout>
      <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-8">
            <div className="flex justify-center mb-4">
              <div className="bg-slate-100 p-3 rounded-xl">
                <Shield className="w-8 h-8 text-slate-700" />
              </div>
            </div>
            <h1 className="text-3xl font-bold text-slate-900 mb-2">
              Consent & Ethics
            </h1>
            <p className="text-slate-600">
              Your privacy and autonomy are fundamental. Review and consent to how SENTINEL works.
            </p>
          </div>

          <Card className="mb-6">
            <h2 className="text-lg font-semibold text-slate-900 mb-4">
              Data Collection Permissions
            </h2>
            <div className="space-y-4">
              <Checkbox
                label="Text Analysis"
                checked={textAnalysis}
                onChange={setTextAnalysis}
                description="Analyze patterns in your written responses to detect changes in communication style and emotional tone."
              />
              <Checkbox
                label="Voice Analysis"
                checked={voiceAnalysis}
                onChange={setVoiceAnalysis}
                description="Analyze speech patterns, tone, and pace from voice recordings to identify emotional indicators."
              />
              <Checkbox
                label="Trend Tracking"
                checked={trendTracking}
                onChange={setTrendTracking}
                description="Monitor changes in your emotional patterns over time to provide early warning indicators."
              />
            </div>
          </Card>

          <Card className="mb-6">
            <h2 className="text-lg font-semibold text-slate-900 mb-4">
              Important Statements
            </h2>
            <div className="space-y-4">
              <Checkbox
                label="I understand this is not a diagnosis"
                checked={acknowledgeNoDiagnosis}
                onChange={setAcknowledgeNoDiagnosis}
                description="SENTINEL provides early indicators only and is not a substitute for professional medical diagnosis or treatment."
              />
              <Checkbox
                label="I understand I own my data"
                checked={acknowledgeDataOwnership}
                onChange={setAcknowledgeDataOwnership}
                description="You have complete control over your data. You can view, download, or permanently delete it at any time from your profile."
              />
            </div>
          </Card>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6 flex gap-3">
            <AlertCircle className="w-5 h-5 text-blue-700 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm text-blue-900 font-medium mb-1">
                You can change these preferences anytime
              </p>
              <p className="text-sm text-blue-800">
                All consent preferences can be modified or withdrawn from your profile settings.
              </p>
            </div>
          </div>

          <Button
            onClick={handleContinue}
            disabled={!allConsentsGiven}
            fullWidth
          >
            I Agree & Continue
          </Button>

          <p className="text-center text-sm text-slate-500 mt-4">
            By continuing, you agree to use SENTINEL responsibly and consult healthcare professionals for any medical concerns.
          </p>
        </div>
      </div>
    </Layout>
  );
}
