import { useState, useEffect } from 'react';
import { User, Download, Trash2, Shield, Phone, AlertTriangle, FileText, ArrowLeft, Check, Edit2, Mail, Calendar } from 'lucide-react';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { Checkbox } from '../components/Checkbox';
import { Input } from '../components/Input';
import { Layout } from '../components/Layout';
import { ProgressTracker } from '../components/ProgressTracker';
import { useApp } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';
import { formatDate } from '../lib/utils';

export function Profile() {
  const navigate = useNavigate();
  const { 
    user, 
    consentPreferences, 
    setConsentPreferences,
    checkIns,
    emergencyContact: contextEmergencyContact,
    setEmergencyContact: setContextEmergencyContact,
    logout,
  } = useApp();

  const [textAnalysis, setTextAnalysis] = useState<boolean>(consentPreferences?.textAnalysis !== undefined ? consentPreferences.textAnalysis : true);
  const [voiceAnalysis, setVoiceAnalysis] = useState<boolean>(consentPreferences?.voiceAnalysis !== undefined ? consentPreferences.voiceAnalysis : true);
  const [trendTracking, setTrendTracking] = useState<boolean>(consentPreferences?.trendTracking !== undefined ? consentPreferences.trendTracking : true);
  const [emergencyContact, setEmergencyContact] = useState(contextEmergencyContact);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  
  // Dynamic editing states
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [userName, setUserName] = useState(user?.email?.split('@')[0] || 'User');
  const [userEmail, setUserEmail] = useState(user?.email || '');
  const [showSaveSuccess, setShowSaveSuccess] = useState(false);
  const [showContactSuccess, setShowContactSuccess] = useState(false);
  const [showPreferenceSuccess, setShowPreferenceSuccess] = useState(false);

  useEffect(() => {
    if (consentPreferences) {
      setTextAnalysis(consentPreferences.textAnalysis);
      setVoiceAnalysis(consentPreferences.voiceAnalysis);
      setTrendTracking(consentPreferences.trendTracking);
    }
  }, [consentPreferences]);

  const sessionSummaries = checkIns.slice(0, 5).map(checkIn => ({
    date: formatDate(checkIn.createdAt),
    type: checkIn.type === 'both' ? 'Text & Voice' : checkIn.type === 'text' ? 'Text' : 'Voice',
    status: 'Analyzed',
  }));

  const handleDownloadData = () => {
    const data = {
      user,
      consentPreferences,
      checkIns,
      emergencyContact: contextEmergencyContact,
      exportDate: new Date().toISOString(),
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `sentinel-data-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleDeleteData = () => {
    if (showDeleteConfirm) {
      logout();
      navigate('/');
    } else {
      setShowDeleteConfirm(true);
    }
  };

  const handleSaveEmergencyContact = () => {
    setContextEmergencyContact(emergencyContact);
    setShowContactSuccess(true);
    setTimeout(() => setShowContactSuccess(false), 3000);
  };

  const handleSavePreferences = () => {
    if (consentPreferences) {
      setConsentPreferences({
        ...consentPreferences,
        textAnalysis,
        voiceAnalysis,
        trendTracking,
      });
    }
    setShowPreferenceSuccess(true);
    setTimeout(() => setShowPreferenceSuccess(false), 3000);
  };

  const handleSaveProfile = () => {
    setIsEditingProfile(false);
    setShowSaveSuccess(true);
    setTimeout(() => setShowSaveSuccess(false), 3000);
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

        {/* Page Header with Animation */}
        <div className="text-center mb-8 space-y-2 animate-fade-in">
          <h1 className="text-4xl font-bold text-[#4E4034]">
            Profile & Settings
          </h1>
          <p className="text-lg text-[#8C7864]">
            Manage your data, privacy, and consent preferences
          </p>
        </div>

        <div className="space-y-6">
          <ProgressTracker />

          <Card className="hover:scale-[1.01] transition-transform duration-300">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="bg-gradient-to-br from-[#B7A996] to-[#8C7864] p-2 rounded-lg shadow-md">
                  <User className="w-5 h-5 text-white" />
                </div>
                <h2 className="text-lg font-semibold text-[#4E4034]">
                  Account Information
                </h2>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => isEditingProfile ? handleSaveProfile() : setIsEditingProfile(true)}
                className="flex items-center gap-2"
              >
                {isEditingProfile ? (
                  <>
                    <Check className="w-4 h-4" />
                    Save
                  </>
                ) : (
                  <>
                    <Edit2 className="w-4 h-4" />
                    Edit
                  </>
                )}
              </Button>
            </div>
            
            {showSaveSuccess && (
              <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg flex items-center gap-2 animate-slide-up">
                <Check className="w-4 h-4 text-green-600" />
                <span className="text-sm text-green-700 font-medium">Profile updated successfully!</span>
              </div>
            )}
            
            <div className="space-y-4">
              {isEditingProfile ? (
                <>
                  <Input
                    label="Name"
                    value={userName}
                    onChange={setUserName}
                    placeholder="Your Name"
                  />
                  <Input
                    label="Email"
                    type="email"
                    value={userEmail}
                    onChange={setUserEmail}
                    placeholder="your.email@example.com"
                  />
                </>
              ) : (
                <>
                  <div className="flex items-center justify-between py-2 hover:bg-[#F5F2EC] px-3 rounded-lg transition-colors">
                    <div className="flex items-center gap-2 text-[#8C7864]">
                      <User className="w-4 h-4" />
                      <span>Name:</span>
                    </div>
                    <span className="font-medium text-[#4E4034]">{userName}</span>
                  </div>
                  <div className="flex items-center justify-between py-2 hover:bg-[#F5F2EC] px-3 rounded-lg transition-colors">
                    <div className="flex items-center gap-2 text-[#8C7864]">
                      <Mail className="w-4 h-4" />
                      <span>Email:</span>
                    </div>
                    <span className="font-medium text-[#4E4034]">{userEmail || 'N/A'}</span>
                  </div>
                  <div className="flex items-center justify-between py-2 hover:bg-[#F5F2EC] px-3 rounded-lg transition-colors">
                    <div className="flex items-center gap-2 text-[#8C7864]">
                      <Calendar className="w-4 h-4" />
                      <span>Account created:</span>
                    </div>
                    <span className="font-medium text-[#4E4034]">
                      {user?.createdAt ? formatDate(user.createdAt) : 'N/A'}
                    </span>
                  </div>
                  <div className="flex items-center justify-between py-2 hover:bg-[#F5F2EC] px-3 rounded-lg transition-colors">
                    <div className="flex items-center gap-2 text-[#8C7864]">
                      <FileText className="w-4 h-4" />
                      <span>Total check-ins:</span>
                    </div>
                    <span className="font-semibold text-[#4E4034] bg-[#D9D2C6] px-3 py-1 rounded-full">
                      {checkIns.length}
                    </span>
                  </div>
                </>
              )}
            </div>
          </Card>

          <Card className="hover:scale-[1.01] transition-transform duration-300">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-gradient-to-br from-[#B7A996] to-[#8C7864] p-2 rounded-lg shadow-md">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-lg font-semibold text-[#4E4034]">
                Consent Preferences
              </h2>
            </div>
            
            {showPreferenceSuccess && (
              <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg flex items-center gap-2 animate-slide-up">
                <Check className="w-4 h-4 text-green-600" />
                <span className="text-sm text-green-700 font-medium">Preferences saved successfully!</span>
              </div>
            )}
            
            <div className="space-y-4">
              <div className="hover:bg-[#F5F2EC] p-3 rounded-lg transition-colors">
                <Checkbox
                  label="Text Analysis"
                  checked={textAnalysis}
                  onChange={setTextAnalysis}
                  description="Analyze patterns in written responses"
                />
              </div>
              <div className="hover:bg-[#F5F2EC] p-3 rounded-lg transition-colors">
                <Checkbox
                  label="Voice Analysis"
                  checked={voiceAnalysis}
                  onChange={setVoiceAnalysis}
                  description="Analyze speech patterns and tone"
                />
              </div>
              <div className="hover:bg-[#F5F2EC] p-3 rounded-lg transition-colors">
                <Checkbox
                  label="Trend Tracking"
                  checked={trendTracking}
                  onChange={setTrendTracking}
                  description="Monitor changes over time"
                />
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-[#D9D2C6]">
              <Button 
                variant="secondary" 
                size="sm" 
                onClick={handleSavePreferences}
                className="w-full sm:w-auto"
              >
                <Check className="w-4 h-4 mr-2" />
                Save Preferences
              </Button>
            </div>
          </Card>

          <Card className="hover:scale-[1.01] transition-transform duration-300">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-gradient-to-br from-[#B7A996] to-[#8C7864] p-2 rounded-lg shadow-md">
                <Phone className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-lg font-semibold text-[#4E4034]">
                Emergency Contact
              </h2>
            </div>
            <p className="text-sm text-[#8C7864] mb-4">
              Optional: Provide a trusted contact who can be notified if your risk level reaches critical.
            </p>
            
            {showContactSuccess && (
              <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg flex items-center gap-2 animate-slide-up">
                <Check className="w-4 h-4 text-green-600" />
                <span className="text-sm text-green-700 font-medium">Contact saved successfully!</span>
              </div>
            )}
            
            <div className="space-y-4">
              <Input
                label="Contact Name & Phone"
                type="text"
                value={emergencyContact}
                onChange={setEmergencyContact}
                placeholder="Jane Doe • (555) 123-4567"
              />
              <Button 
                onClick={handleSaveEmergencyContact} 
                variant="secondary" 
                size="sm"
                className="w-full sm:w-auto"
              >
                <Check className="w-4 h-4 mr-2" />
                Save Contact
              </Button>
            </div>
          </Card>

          <Card className="hover:scale-[1.01] transition-transform duration-300">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-gradient-to-br from-[#B7A996] to-[#8C7864] p-2 rounded-lg shadow-md">
                <FileText className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-lg font-semibold text-[#4E4034]">
                Recent Check-Ins ({checkIns.length})
              </h2>
            </div>
            <div className="space-y-2">
              {sessionSummaries.length > 0 ? (
                sessionSummaries.map((session, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between py-3 px-3 border-b border-[#D9D2C6] last:border-0 hover:bg-[#F5F2EC] rounded-lg transition-all duration-200 hover:scale-[1.02]"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div>
                      <div className="font-medium text-[#4E4034]">{session.date}</div>
                      <div className="text-sm text-[#8C7864] flex items-center gap-2">
                        <span className="inline-block w-2 h-2 bg-[#B7A996] rounded-full"></span>
                        {session.type}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-green-600" />
                      <span className="text-sm text-green-700 font-medium">
                        {session.status}
                      </span>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-8 text-[#8C7864]">
                  <FileText className="w-12 h-12 mx-auto mb-2 opacity-50" />
                  <p>No check-ins yet. Start your first check-in!</p>
                </div>
              )}
            </div>
          </Card>

          <Card className="hover:scale-[1.01] transition-transform duration-300">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-gradient-to-br from-[#B7A996] to-[#8C7864] p-2 rounded-lg shadow-md">
                <Download className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-lg font-semibold text-[#4E4034]">
                Download Your Data
              </h2>
            </div>
            <p className="text-sm text-[#8C7864] mb-4">
              Export all your data in a portable format. This includes all check-ins, analyses, and trends.
            </p>
            <Button 
              onClick={handleDownloadData} 
              variant="outline"
              className="w-full sm:w-auto hover:scale-105 transition-transform"
            >
              <Download className="w-4 h-4 mr-2" />
              Download Data
            </Button>
          </Card>

          <Card className="border-red-200 hover:scale-[1.01] transition-transform duration-300">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-red-50 p-2 rounded-lg shadow-md">
                <Trash2 className="w-5 h-5 text-red-700" />
              </div>
              <h2 className="text-lg font-semibold text-[#4E4034]">
                Delete All Data
              </h2>
            </div>
            <p className="text-sm text-[#8C7864] mb-4">
              Permanently delete all your data from SENTINEL. This action cannot be undone.
            </p>

            {showDeleteConfirm && (
              <div className="bg-red-50 border-2 border-red-200 rounded-lg p-4 mb-4 flex items-start gap-3 animate-slide-up">
                <AlertTriangle className="w-5 h-5 text-red-700 flex-shrink-0 mt-0.5 animate-pulse" />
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
              <Button 
                onClick={handleDeleteData} 
                variant="danger"
                className={showDeleteConfirm ? 'animate-pulse' : ''}
              >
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
