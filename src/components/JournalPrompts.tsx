import { useState } from 'react';
import { RefreshCw } from 'lucide-react';
import { Card } from './Card';

const prompts = [
  "What made you smile today?",
  "What's one thing you're grateful for right now?",
  "How did you take care of yourself today?",
  "What's a small win you had this week?",
  "What would you tell a friend who felt the way you do?",
  "What's one thing you're looking forward to?",
  "How did you show yourself kindness today?",
  "What boundaries did you honor today?",
  "What challenged you today and how did you handle it?",
  "What does your ideal day look like?",
  "What's a moment from today you want to remember?",
  "How can you be gentle with yourself right now?",
];

export function JournalPrompts() {
  const [currentPrompt, setCurrentPrompt] = useState(
    prompts[Math.floor(Math.random() * prompts.length)]
  );
  const [isRotating, setIsRotating] = useState(false);

  const getNewPrompt = () => {
    setIsRotating(true);
    setTimeout(() => {
      let newPrompt = prompts[Math.floor(Math.random() * prompts.length)];
      while (newPrompt === currentPrompt && prompts.length > 1) {
        newPrompt = prompts[Math.floor(Math.random() * prompts.length)];
      }
      setCurrentPrompt(newPrompt);
      setIsRotating(false);
    }, 300);
  };

  return (
    <Card className="bg-gradient-to-br from-[#F5F2EC] to-blue-50 border-2 border-blue-200 shadow-sm hover:shadow-lg transition-all">
      <div className="flex items-start justify-between gap-4 mb-4">
        <h3 className="text-lg font-bold text-[#4E4034]">
          Journal Prompt 📝
        </h3>
        <button
          onClick={getNewPrompt}
          disabled={isRotating}
          className="p-2.5 rounded-lg bg-white/60 hover:bg-white transition-all shadow-sm hover:shadow-md active:scale-95 disabled:opacity-50"
          aria-label="Get new prompt"
        >
          <RefreshCw className={`w-4 h-4 text-[#8C7864] transition-transform ${
            isRotating ? 'animate-spin' : ''
          }`} />
        </button>
      </div>
      
      <div className={`bg-white/40 rounded-lg p-4 mb-4 transition-all duration-300 ${
        isRotating ? 'opacity-0 scale-95' : 'opacity-100 scale-100'
      }`}>
        <p className="text-[#4E4034] text-lg font-medium leading-relaxed">
          "{currentPrompt}"
        </p>
      </div>
      
      <p className="text-sm text-[#8C7864]">
        Reflect on this during your next check-in or in your personal journal.
      </p>
    </Card>
  );
}
