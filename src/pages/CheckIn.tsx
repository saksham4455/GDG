import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mic, MicOff, Send, Info } from 'lucide-react';
import { Button } from '../components/Button';
import { Textarea } from '../components/Textarea';
import { Card } from '../components/Card';
import { Layout } from '../components/Layout';

export function CheckIn() {
  const navigate = useNavigate();
  const [textEntry, setTextEntry] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);

  const handleVoiceRecording = () => {
    if (!isRecording) {
      setIsRecording(true);
      const timer = setInterval(() => {
        setRecordingTime((prev) => {
          if (prev >= 60) {
            clearInterval(timer);
            setIsRecording(false);
            return 60;
          }
          return prev + 1;
        });
      }, 1000);
    } else {
      setIsRecording(false);
      setRecordingTime(0);
    }
  };

  const handleSubmit = () => {
    if (textEntry.trim() || recordingTime > 0) {
      navigate('/dashboard');
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <Layout showNav>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">
            Daily Check-In
          </h1>
          <p className="text-slate-600">
            Share how you're feeling today. There are no right or wrong answers.
          </p>
        </div>

        <div className="space-y-6">
          <Card>
            <Textarea
              label="How was your day?"
              value={textEntry}
              onChange={setTextEntry}
              placeholder="Take your time... You can write about your thoughts, feelings, or anything that's on your mind."
              rows={6}
            />
            <div className="mt-2 text-sm text-slate-500">
              Express yourself freely. This is a judgment-free space.
            </div>
          </Card>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-300"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-slate-50 text-slate-500">
                Or
              </span>
            </div>
          </div>

          <Card>
            <div className="flex items-start gap-3 mb-4">
              <Info className="w-5 h-5 text-slate-500 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-medium text-slate-900 mb-1">
                  Voice Recording
                </h3>
                <p className="text-sm text-slate-600">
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
                    : 'bg-slate-700 hover:bg-slate-800'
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
                  <div className="text-2xl font-semibold text-slate-900 mb-1">
                    {formatTime(recordingTime)}
                  </div>
                  <div className="text-sm text-slate-600">
                    {recordingTime >= 60 ? 'Recording complete' : 'Recording...'}
                  </div>
                </div>
              )}

              {!isRecording && recordingTime === 0 && (
                <div className="text-sm text-slate-500 text-center">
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

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 flex gap-3">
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

          <div className="flex gap-4">
            <Button
              onClick={handleSubmit}
              disabled={!textEntry.trim() && recordingTime === 0}
              fullWidth
            >
              <Send className="w-4 h-4 mr-2" />
              Submit Check-In
            </Button>
          </div>
        </div>
      </div>
    </Layout>
  );
}
