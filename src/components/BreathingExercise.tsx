import { useState, useEffect } from 'react';
import { Wind } from 'lucide-react';
import { Button } from './Button';

interface BreathingExerciseProps {
  onClose?: () => void;
}

export function BreathingExercise({ onClose }: BreathingExerciseProps) {
  const [phase, setPhase] = useState<'inhale' | 'hold' | 'exhale' | 'rest'>('inhale');
  const [count, setCount] = useState(4);
  const [isActive, setIsActive] = useState(false);
  const [cycles, setCycles] = useState(0);

  useEffect(() => {
    if (!isActive) return;

    const timer = setInterval(() => {
      setCount((prev) => {
        if (prev > 1) return prev - 1;

        // Move to next phase
        if (phase === 'inhale') {
          setPhase('hold');
          return 4;
        } else if (phase === 'hold') {
          setPhase('exhale');
          return 4;
        } else if (phase === 'exhale') {
          setPhase('rest');
          return 4;
        } else {
          setCycles((c) => c + 1);
          setPhase('inhale');
          return 4;
        }
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isActive, phase]);

  const getPhaseText = () => {
    switch (phase) {
      case 'inhale':
        return 'Breathe In';
      case 'hold':
        return 'Hold';
      case 'exhale':
        return 'Breathe Out';
      case 'rest':
        return 'Rest';
    }
  };

  const getPhaseColor = () => {
    switch (phase) {
      case 'inhale':
        return 'bg-blue-500';
      case 'hold':
        return 'bg-[#8C7864]';
      case 'exhale':
        return 'bg-green-500';
      case 'rest':
        return 'bg-[#D9D2C6]';
    }
  };

  return (
    <div className="bg-gradient-to-br from-[#F5F2EC] to-white rounded-xl p-6 sm:p-8 text-center slide-up">
      <div className="flex items-center justify-center gap-2.5 mb-4">
        <div className="bg-[#D9D2C6] p-2 rounded-lg">
          <Wind className="w-5 h-5 text-[#8C7864]" />
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-[#4E4034]">Box Breathing</h2>
      </div>

      <p className="text-[#8C7864] mb-6 text-sm sm:text-base">
        A calming technique used to reduce stress and anxiety. Follow the rhythm.
      </p>

      <div className="relative w-64 h-64 mx-auto mb-8">
        <div
          className={`absolute inset-0 rounded-full ${getPhaseColor()} transition-all duration-1000 flex items-center justify-center ${
            isActive ? 'scale-100 opacity-100' : 'scale-75 opacity-50'
          }`}
        >
          <div className="text-white">
            <div className="text-4xl font-bold mb-2">{count}</div>
            <div className="text-xl">{getPhaseText()}</div>
          </div>
        </div>
      </div>

      {isActive && (
        <p className="text-sm text-[#8C7864] mb-6 font-medium">
          Cycle {cycles + 1} • Keep going, you're doing great
        </p>
      )}

      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        {!isActive ? (
          <Button 
            onClick={() => setIsActive(true)}
            size="lg"
            className="min-w-[180px]"
          >
            Start Exercise
          </Button>
        ) : (
          <Button
            onClick={() => {
              setIsActive(false);
              setPhase('inhale');
              setCount(4);
              setCycles(0);
            }}
            variant="secondary"
            size="lg"
            className="min-w-[180px]"
          >
            Stop Exercise
          </Button>
        )}
        {onClose && (
          <Button 
            onClick={onClose} 
            variant="outline"
            size="lg"
          >
            Close
          </Button>
        )}
      </div>
    </div>
  );
}
