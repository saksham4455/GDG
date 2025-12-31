import { Card } from './Card';
import { TrendingUp, TrendingDown, Calendar } from 'lucide-react';
import { useState } from 'react';

interface TrendDataPoint {
  day: string;
  score: number;
  date: string;
}

interface InsightsGraphProps {
  trendData: TrendDataPoint[];
  currentRiskLevel: 'green' | 'yellow' | 'orange' | 'red';
}

export function InsightsGraph({ trendData, currentRiskLevel }: InsightsGraphProps) {
  const [hoveredPoint, setHoveredPoint] = useState<number | null>(null);
  
  if (trendData.length === 0) {
    return (
      <Card className="lg:col-span-2">
        <div className="text-center py-12">
          <Calendar className="w-12 h-12 text-[#D9D2C6] mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-[#4E4034] mb-2">
            No Data Yet
          </h3>
          <p className="text-sm text-[#8C7864]">
            Complete a few check-ins to see your emotional well-being trend
          </p>
        </div>
      </Card>
    );
  }

  const maxScore = Math.max(...trendData.map((d) => d.score), 100);
  const minScore = Math.min(...trendData.map((d) => d.score), 0);
  const scoreChange = trendData.length >= 2 ? trendData[trendData.length - 1].score - trendData[0].score : 0;

  // Calculate points for the line graph
  const points = trendData.map((data, index) => {
    const x = (index / (trendData.length - 1)) * 100;
    const normalizedScore = (data.score - minScore) / (maxScore - minScore || 1);
    const y = 100 - (normalizedScore * 100);
    return { x, y, score: data.score, day: data.day };
  });

  // Create SVG path for the line
  const linePath = points
    .map((point, index) => `${index === 0 ? 'M' : 'L'} ${point.x},${point.y}`)
    .join(' ');

  // Create SVG path for the area under the line
  const areaPath = `${linePath} L 100,100 L 0,100 Z`;

  // Determine color based on risk level
  const getColor = () => {
    switch (currentRiskLevel) {
      case 'green': return { line: '#22c55e', area: '#22c55e20', dots: '#16a34a' };
      case 'yellow': return { line: '#eab308', area: '#eab30820', dots: '#ca8a04' };
      case 'orange': return { line: '#f97316', area: '#f9731620', dots: '#ea580c' };
      case 'red': return { line: '#ef4444', area: '#ef444420', dots: '#dc2626' };
    }
  };

  const colors = getColor();

  return (
    <Card className="lg:col-span-2">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-lg font-bold text-[#4E4034]">
            Emotional Well-Being Trend
          </h2>
          <p className="text-sm text-[#8C7864] mt-1">
            Your scores over the past week
          </p>
        </div>
        <div className="flex items-center gap-2 text-sm text-[#8C7864]">
          <Calendar className="w-4 h-4" />
          <span>7 Days</span>
        </div>
      </div>

      {/* Graph Container */}
      <div className="relative h-48 mb-4 bg-gradient-to-b from-[#F5F2EC] to-white rounded-lg p-4">
        {/* Y-axis labels */}
        <div className="absolute left-0 top-0 bottom-0 flex flex-col justify-between text-xs text-[#8C7864] pr-2">
          <span className="font-semibold">{maxScore}</span>
          <span>{Math.round((maxScore + minScore) / 2)}</span>
          <span className="font-semibold">{minScore}</span>
        </div>

        {/* Graph SVG */}
        <div className="ml-8 h-full relative">
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="w-full h-full"
          >
            {/* Grid lines */}
            <line x1="0" y1="0" x2="100" y2="0" stroke="#D9D2C6" strokeWidth="0.5" />
            <line x1="0" y1="50" x2="100" y2="50" stroke="#D9D2C6" strokeWidth="0.3" strokeDasharray="2,2" />
            <line x1="0" y1="100" x2="100" y2="100" stroke="#D9D2C6" strokeWidth="0.5" />

            {/* Area under the line */}
            <path
              d={areaPath}
              fill={colors.area}
              opacity="0.3"
              className="animate-fade-in"
              style={{
                animation: 'fadeIn 0.8s ease-in-out',
              }}
            />

            {/* Main line */}
            <path
              d={linePath}
              fill="none"
              stroke={colors.line}
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="transition-all duration-300"
              style={{
                strokeDasharray: hoveredPoint !== null ? '0' : '200',
                strokeDashoffset: hoveredPoint !== null ? '0' : '200',
                animation: 'drawLine 1.5s ease-in-out forwards',
              }}
            />

            {/* Data points */}
            {points.map((point, index) => {
              const isHovered = hoveredPoint === index;
              return (
                <g key={index}>
                  {/* Hover effect circle */}
                  {isHovered && (
                    <circle
                      cx={point.x}
                      cy={point.y}
                      r="6"
                      fill={colors.line}
                      opacity="0.2"
                      className="animate-ping"
                    />
                  )}
                  {/* Main data point */}
                  <circle
                    cx={point.x}
                    cy={point.y}
                    r={isHovered ? "4" : "3"}
                    fill={colors.dots}
                    className="transition-all duration-200 cursor-pointer"
                    style={{
                      filter: isHovered ? 'drop-shadow(0 0 4px rgba(0,0,0,0.3))' : 'none',
                      animation: `popIn 0.3s ease-out ${index * 0.1}s both`,
                    }}
                    onMouseEnter={() => setHoveredPoint(index)}
                    onMouseLeave={() => setHoveredPoint(null)}
                  />
                  {/* Invisible larger circle for easier hover */}
                  <circle
                    cx={point.x}
                    cy={point.y}
                    r="10"
                    fill="transparent"
                    className="cursor-pointer"
                    onMouseEnter={() => setHoveredPoint(index)}
                    onMouseLeave={() => setHoveredPoint(null)}
                  />
                </g>
              );
            })}
          </svg>
          
          {/* Floating tooltip */}
          {hoveredPoint !== null && (
            <div
              className="absolute bg-[#4E4034] text-white px-3 py-2 rounded-lg shadow-lg text-sm font-semibold animate-fade-in pointer-events-none"
              style={{
                left: `${(points[hoveredPoint].x / 100) * 100}%`,
                top: `${(points[hoveredPoint].y / 100) * 100}%`,
                transform: 'translate(-50%, -120%)',
                zIndex: 50,
              }}
            >
              <div className="text-center">
                <div className="text-xs text-[#D9D2C6] mb-1">
                  {points[hoveredPoint].day}
                </div>
                <div className="text-base font-bold">
                  Score: {points[hoveredPoint].score}
                </div>
              </div>
              {/* Arrow */}
              <div
                className="absolute left-1/2 bottom-0 w-2 h-2 bg-[#4E4034] transform rotate-45 translate-y-1/2 -translate-x-1/2"
              />
            </div>
          )}
        </div>
      </div>

      {/* Add keyframe animations */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 0.3; }
        }
        @keyframes drawLine {
          from {
            stroke-dashoffset: 200;
          }
          to {
            stroke-dashoffset: 0;
          }
        }
        @keyframes popIn {
          0% {
            transform: scale(0);
            opacity: 0;
          }
          50% {
            transform: scale(1.2);
          }
          100% {
            transform: scale(1);
            opacity: 1;
          }
        }
      `}</style>

      {/* X-axis labels */}
      <div className="flex justify-between mb-4 ml-8">
        {trendData.map((data, index) => (
          <div
            key={index}
            className="flex-1 text-center transition-all duration-200"
            onMouseEnter={() => setHoveredPoint(index)}
            onMouseLeave={() => setHoveredPoint(null)}
          >
            <span className={`text-xs font-medium transition-all duration-200 cursor-pointer ${
              data.day === 'Today' 
                ? 'text-[#4E4034] font-bold' 
                : hoveredPoint === index
                ? 'text-[#4E4034] font-semibold scale-110 inline-block'
                : 'text-[#8C7864]'
            }`}>
              {data.day}
            </span>
          </div>
        ))}
      </div>

      {/* Trend indicator */}
      <div className="flex items-center justify-between pt-4 border-t-2 border-[#D9D2C6]">
        <div className="flex items-center gap-3">
          {scoreChange < 0 ? (
            <>
              <div className="bg-orange-100 p-2 rounded-lg animate-pulse">
                <TrendingDown className="w-5 h-5 text-orange-600" />
              </div>
              <div className="animate-slide-up">
                <div className="text-sm font-bold text-[#4E4034]">
                  {Math.abs(scoreChange)} point decrease
                </div>
                <div className="text-xs text-[#8C7864]">
                  over the past 7 days
                </div>
              </div>
            </>
          ) : scoreChange > 0 ? (
            <>
              <div className="bg-green-100 p-2 rounded-lg animate-pulse">
                <TrendingUp className="w-5 h-5 text-green-600" />
              </div>
              <div className="animate-slide-up">
                <div className="text-sm font-bold text-[#4E4034]">
                  {Math.abs(scoreChange)} point increase
                </div>
                <div className="text-xs text-[#8C7864]">
                  over the past 7 days
                </div>
              </div>
            </>
          ) : (
            <>
              <div className="bg-blue-100 p-2 rounded-lg">
                <div className="w-5 h-5 flex items-center justify-center">
                  <div className="w-4 h-0.5 bg-blue-600 rounded-full"></div>
                </div>
              </div>
              <div className="animate-slide-up">
                <div className="text-sm font-bold text-[#4E4034]">
                  Stable trend
                </div>
                <div className="text-xs text-[#8C7864]">
                  Consistent pattern over the past week
                </div>
              </div>
            </>
          )}
        </div>

        {/* Score range indicator with animation */}
        <div className="text-right animate-fade-in">
          <div className="text-xs text-[#8C7864] mb-1">Score Range</div>
          <div className="text-sm font-bold text-[#4E4034]">
            {minScore} - {maxScore}
          </div>
        </div>
      </div>
    </Card>
  );
}
