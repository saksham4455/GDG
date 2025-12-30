import { useState } from 'react';
import { User, Download, Trash2, Shield, Phone, AlertTriangle, FileText } from 'lucide-react';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { Checkbox } from '../components/Checkbox';
import { Input } from '../components/Input';
import { Layout } from '../components/Layout';

export function Profile() {
  const [textAnalysis, setTextAnalysis] = useState(true);
  const [voiceAnalysis, setVoiceAnalysis] = useState(true);
  const [trendTracking, setTrendTracking] = useState(true);
  const [emergencyContact, setEmergencyContact] = useState('');
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const sessionSummaries = [
    { date: 'Dec 29, 2025', type: 'Text', status: 'Analyzed' },
    { date: 'Dec 28, 2025', type: 'Voice', status: 'Analyzed' },
    { date: 'Dec 27, 2025', type: 'Text', status: 'Analyzed' },
    { date: 'Dec 26, 2025', type: 'Text & Voice', status: 'Analyzed' },
    { date: 'Dec 25, 2025', type: 'Text', status: 'Analyzed' },
  ];

  const handleDownloadData = () => {
    alert('Your data export has been prepared. Download will begin shortly.');
  };

  const handleDeleteData = () => {
    if (showDeleteConfirm) {
      alert('All your data has been permanently deleted.');
      setShowDeleteConfirm(false);
    } else {
      setShowDeleteConfirm(true);
    }
  };

  const handleSaveEmergencyContact = () => {
    alert('Emergency contact saved successfully.');
  };

  return (
    <Layout showNav>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">
            Profile & Data Control
          </h1>
          <p className="text-slate-600">
            Manage your data, privacy, and consent preferences
          </p>
        </div>

        <div className="space-y-6">
          <Card>
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-slate-100 p-2 rounded-lg">
                <User className="w-5 h-5 text-slate-700" />
              </div>
              <h2 className="text-lg font-semibold text-slate-900">
                Account Information
              </h2>
            </div>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-600">Email:</span>
                <span className="font-medium text-slate-900">user@example.com</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Account created:</span>
                <span className="font-medium text-slate-900">Dec 15, 2025</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-600">Total check-ins:</span>
                <span className="font-medium text-slate-900">42</span>
              </div>
            </div>
          </Card>

          <Card>
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-slate-100 p-2 rounded-lg">
                <Shield className="w-5 h-5 text-slate-700" />
              </div>
              <h2 className="text-lg font-semibold text-slate-900">
                Consent Preferences
              </h2>
            </div>
            <div className="space-y-4">
              <Checkbox
                label="Text Analysis"
                checked={textAnalysis}
                onChange={setTextAnalysis}
                description="Analyze patterns in written responses"
              />
              <Checkbox
                label="Voice Analysis"
                checked={voiceAnalysis}
                onChange={setVoiceAnalysis}
                description="Analyze speech patterns and tone"
              />
              <Checkbox
                label="Trend Tracking"
                checked={trendTracking}
                onChange={setTrendTracking}
                description="Monitor changes over time"
              />
            </div>
            <div className="mt-4 pt-4 border-t border-slate-200">
              <Button variant="secondary" size="sm">
                Save Preferences
              </Button>
            </div>
          </Card>

          <Card>
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-slate-100 p-2 rounded-lg">
                <Phone className="w-5 h-5 text-slate-700" />
              </div>
              <h2 className="text-lg font-semibold text-slate-900">
                Emergency Contact
              </h2>
            </div>
            <p className="text-sm text-slate-600 mb-4">
              Optional: Provide a trusted contact who can be notified if your risk level reaches critical.
            </p>
            <div className="space-y-4">
              <Input
                label="Contact Name & Phone"
                type="text"
                value={emergencyContact}
                onChange={setEmergencyContact}
                placeholder="Jane Doe • (555) 123-4567"
              />
              <Button onClick={handleSaveEmergencyContact} variant="secondary" size="sm">
                Save Contact
              </Button>
            </div>
          </Card>

          <Card>
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-slate-100 p-2 rounded-lg">
                <FileText className="w-5 h-5 text-slate-700" />
              </div>
              <h2 className="text-lg font-semibold text-slate-900">
                Session Summaries
              </h2>
            </div>
            <div className="space-y-2">
              {sessionSummaries.map((session, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between py-3 border-b border-slate-200 last:border-0"
                >
                  <div>
                    <div className="font-medium text-slate-900">{session.date}</div>
                    <div className="text-sm text-slate-600">{session.type}</div>
                  </div>
                  <div className="text-sm text-green-700 font-medium">
                    {session.status}
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-slate-100 p-2 rounded-lg">
                <Download className="w-5 h-5 text-slate-700" />
              </div>
              <h2 className="text-lg font-semibold text-slate-900">
                Download Your Data
              </h2>
            </div>
            <p className="text-sm text-slate-600 mb-4">
              Export all your data in a portable format. This includes all check-ins, analyses, and trends.
            </p>
            <Button onClick={handleDownloadData} variant="outline">
              <Download className="w-4 h-4 mr-2" />
              Download Data
            </Button>
          </Card>

          <Card className="border-red-200">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-red-50 p-2 rounded-lg">
                <Trash2 className="w-5 h-5 text-red-700" />
              </div>
              <h2 className="text-lg font-semibold text-slate-900">
                Delete All Data
              </h2>
            </div>
            <p className="text-sm text-slate-600 mb-4">
              Permanently delete all your data from SENTINEL. This action cannot be undone.
            </p>

            {showDeleteConfirm && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4 flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-red-700 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm text-red-900 font-medium mb-1">
                    Are you absolutely sure?
                  </p>
                  <p className="text-sm text-red-800">
                    This will permanently delete all your check-ins, analyses, and account data. This action cannot be reversed.
                  </p>
                </div>
              </div>
            )}

            <div className="flex gap-3">
              <Button onClick={handleDeleteData} variant="danger">
                {showDeleteConfirm ? 'Confirm Delete' : 'Delete My Data'}
              </Button>
              {showDeleteConfirm && (
                <Button onClick={() => setShowDeleteConfirm(false)} variant="outline">
                  Cancel
                </Button>
              )}
            </div>
          </Card>
        </div>
      </div>
    </Layout>
  );
}
