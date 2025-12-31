import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, AlertCircle, CheckCircle } from 'lucide-react';
import { Button } from '../components/Button';
import { Checkbox } from '../components/Checkbox';
import { Card } from '../components/Card';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { useApp } from '../context/AppContext';

export function Consent() {
  const navigate = useNavigate();
  const { setConsentPreferences } = useApp();
  const [textAnalysis, setTextAnalysis] = useState(false);
  const [voiceAnalysis, setVoiceAnalysis] = useState(false);
  const [trendTracking, setTrendTracking] = useState(false);
  const [acknowledgeNoDiagnosis, setAcknowledgeNoDiagnosis] = useState(false);
  const [acknowledgeDataOwnership, setAcknowledgeDataOwnership] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const consents = [
    textAnalysis,
    voiceAnalysis,
    trendTracking,
    acknowledgeNoDiagnosis,
    acknowledgeDataOwnership,
  ];
  const completedCount = consents.filter(Boolean).length;
  const totalCount = consents.length;
  const progress = (completedCount / totalCount) * 100;

  const allConsentsGiven =
    textAnalysis &&
    voiceAnalysis &&
    trendTracking &&
    acknowledgeNoDiagnosis &&
    acknowledgeDataOwnership;

  useEffect(() => {
    if (allConsentsGiven) {
      setShowSuccess(true);
    } else {
      setShowSuccess(false);
    }
  }, [allConsentsGiven]);

  const handleContinue = () => {
    if (allConsentsGiven) {
      setConsentPreferences({
        textAnalysis,
        voiceAnalysis,
        trendTracking,
        acknowledgeNoDiagnosis,
        acknowledgeDataOwnership,
      });
      navigate('/dashboard');
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F2EC] flex flex-col">
      <Header />
      
      <div className="flex-1 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto">
          {/* Progress Bar */}
          <div className="mb-6">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-semibold text-[#8C7864]">
                Progress: {completedCount}/{totalCount}
              </span>
              <span className="text-sm font-bold text-[#4E4034]">
                {Math.round(progress)}%
              </span>
            </div>
            <div className="w-full bg-[#D9D2C6] rounded-full h-3 overflow-hidden shadow-inner">
              <div
                className="h-full bg-gradient-to-r from-[#B7A996] to-[#8C7864] transition-all duration-500 ease-out rounded-full"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          <div className="text-center mb-8 animate-fade-in">
            <div className="flex justify-center mb-4">
              <div className="bg-gradient-to-br from-[#B7A996] to-[#8C7864] p-3 rounded-xl shadow-lg">
                <Shield className="w-8 h-8 text-white" />
              </div>
            </div>
            <h1 className="text-4xl font-bold text-[#4E4034] mb-2">
              Consent & Ethics
            </h1>
            <p className="text-lg text-[#8C7864]">
              Your privacy and autonomy are fundamental. Review and consent to how SENTINEL works.
            </p>
          </div>

          <Card className="mb-6 hover:shadow-xl transition-shadow duration-300">
            <h2 className="text-lg font-semibold text-[#4E4034] mb-4">
              Data Collection Permissions
            </h2>
            {showSuccess && (
              <div className="mb-4 p-4 bg-green-50 border-2 border-green-200 rounded-lg flex items-center gap-3 animate-slide-up">
                <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0" />
                <div>
                  <p className="text-sm font-semibold text-green-900">
                    All consents provided! 🎉
                  </p>
                  <p className="text-xs text-green-700">
                    You're ready to continue to your dashboard.
                  </p>
                </div>
              </div>
            )}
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

          <p className="text-center text-sm text-[#B7A996] mt-4">
            By continuing, you agree to use SENTINEL responsibly and consult healthcare professionals for any medical concerns.
          </p>
        </div>
      </div>
      
      <Footer />
    </div>
  );
}
