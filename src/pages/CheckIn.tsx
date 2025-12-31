import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mic, MicOff, Send, Info, Wind, ArrowLeft } from 'lucide-react';
import { Button } from '../components/Button';
import { Textarea } from '../components/Textarea';
import { Card } from '../components/Card';
import { Layout } from '../components/Layout';
import { MoodSelector, MoodType } from '../components/MoodSelector';
import { BreathingExercise } from '../components/BreathingExercise';
import { formatTime } from '../lib/utils';
import { useApp } from '../context/AppContext';

export function CheckIn() {
  const navigate = useNavigate();
  const { addCheckIn } = useApp();
  const [textEntry, setTextEntry] = useState('');
  const [selectedMood, setSelectedMood] = useState<MoodType>();
  const [showBreathing, setShowBreathing] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isRecording) {
      timer = setInterval(() => {
        setRecordingTime((prev) => {
          if (prev >= 60) {
            setIsRecording(false);
            return 60;
          }
          return prev + 1;
        });
      }, 1000);
    }
    return () => {
      if (timer) clearInterval(timer);
    };
  }, [isRecording]);

  const handleVoiceRecording = () => {
    setIsRecording(!isRecording);
    if (isRecording) {
      // Stop recording
      setRecordingTime((prev) => prev);
    }
  };

  const handleSubmit = async () => {
    if (!textEntry.trim() && recordingTime === 0) return;

    setLoading(true);
    try {
      // Simulate processing
      await new Promise(resolve => setTimeout(resolve, 1500));

      const checkInType = textEntry && recordingTime > 0 
        ? 'both' 
        : textEntry 
        ? 'text' 
        : 'voice';

      addCheckIn({
        type: checkInType,
        mood: selectedMood,
        textContent: textEntry || undefined,
        voiceDuration: recordingTime > 0 ? recordingTime : undefined,
      });

      navigate('/dashboard');
    } catch (error) {
      console.error('Failed to submit check-in:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout showNav>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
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
        <div className="text-center mb-8 space-y-2 animate-fade-in">
          <h1 className="text-4xl font-bold text-[#4E4034]">
            Daily Check-In
          </h1>
          <p className="text-lg text-[#8C7864]">
            Share how you're feeling today
          </p>
        </div>
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-[#4E4034] mb-2">
            Daily Check-In
          </h1>
          <p className="text-[#8C7864]">
            Share how you're feeling today. There are no right or wrong answers.
          </p>
        </div>

        <div className="space-y-6">
          <Card>
            <MoodSelector selectedMood={selectedMood} onMoodSelect={setSelectedMood} />
          </Card>

          <Card>
            <Textarea
              label="How was your day?"
              value={textEntry}
              onChange={setTextEntry}
              placeholder="Take your time... You can write about your thoughts, feelings, or anything that's on your mind."
              rows={6}
            />
            <div className="mt-2 text-sm text-[#B7A996]">
              Express yourself freely. This is a judgment-free space.
            </div>
          </Card>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-[#D9D2C6]"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-[#F5F2EC] text-[#B7A996]">
                Or
              </span>
            </div>
          </div>

          <Card>
            <div className="flex items-start gap-3 mb-4">
              <Info className="w-5 h-5 text-[#B7A996] flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-medium text-[#4E4034] mb-1">
                  Voice Recording
                </h3>
                <p className="text-sm text-[#8C7864]">
                  Speak naturally for 30-60 seconds. Share whatever feels right in the moment.
                </p>
              </div>
            </div>

            <div className="flex flex-col items-center gap-4">
              <button
                onClick={handleVoiceRecording}
                className={`w-20 h-20 rounded-full flex items-center justify-center transition-all ${
                  isRecording
                    ? 'bg-red-500 hover:bg-red-600 animate-pulse'
                    : 'bg-[#8C7864] hover:bg-[#4E4034]'
                }`}
              >
                {isRecording ? (
                  <MicOff className="w-8 h-8 text-white" />
                ) : (
                  <Mic className="w-8 h-8 text-white" />
                )}
              </button>

              {isRecording && (
                <div className="text-center">
                  <div className="text-2xl font-semibold text-[#4E4034] mb-1">
                    {formatTime(recordingTime)}
                  </div>
                  <div className="text-sm text-[#8C7864]">
                    {recordingTime >= 60 ? 'Recording complete' : 'Recording...'}
                  </div>
                </div>
              )}

              {!isRecording && recordingTime === 0 && (
                <div className="text-sm text-[#B7A996] text-center">
                  Tap the microphone to start recording
                </div>
              )}

              {!isRecording && recordingTime > 0 && (
                <div className="text-sm text-green-700 text-center font-medium">
                  Recording saved ({formatTime(recordingTime)})
                </div>
              )}
            </div>
          </Card>

          <Card>
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <h3 className="text-lg font-semibold text-[#4E4034]">Need to calm down?</h3>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => setShowBreathing(!showBreathing)}
                  className="w-full sm:w-auto"
                >
                  <Wind className="w-4 h-4 mr-2" />
                  {showBreathing ? 'Hide' : 'Show'} Breathing Exercise
                </Button>
              </div>
              {showBreathing && (
                <div className="pt-4 border-t border-[#D9D2C6]">
                  <BreathingExercise />
                </div>
              )}
            </div>
          </Card>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-5 flex gap-3">
            <Info className="w-5 h-5 text-blue-700 flex-shrink-0 mt-0.5" />
            <div className="text-sm">
              <p className="text-blue-900 font-medium mb-1">
                Your privacy is protected
              </p>
              <p className="text-blue-800">
                All entries are encrypted and analyzed only to provide you with personalized insights. They are never shared with third parties.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <Button
              onClick={handleSubmit}
              disabled={!textEntry.trim() && recordingTime === 0}
              loading={loading}
              size="lg"
              fullWidth
              className="flex items-center justify-center"
            >
              <Send className="w-5 h-5 mr-2" />
              Submit Check-In
            </Button>
          </div>
        </div>
      </div>
    </Layout>
  );
}
