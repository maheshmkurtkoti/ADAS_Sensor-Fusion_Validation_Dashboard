'use client';

import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

type Scenario = 'normal' | 'false_positive' | 'false_negative' | 'time_delay';


interface ScenarioData {
  tp: number;
  fp: number;
  fn: number;
  meanError: number;
  insight: string;
}


const scenarioData: Record<Scenario, ScenarioData> = {
  normal: {
    tp: 94,
    fp: 3,
    fn: 2,
    meanError: 0.24,
    insight: 'System performing optimally. Radar-Camera fusion aligned with Lidar ground truth.',
  },
  'false-positive': {
    tp: 87,
    fp: 18,
    meanError: 0.31,
    fn: 1,
    insight: '⚠️ High False Positives detected → possible radar noise. Consider calibration check.',
  },
  'false-negative': {
    tp: 82,
    fp: 4,
    fn: 14,
    meanError: 0.28,
    insight: '⚠️ High False Negatives detected → objects missed by fusion. Review camera parameters.',
  },
  'time-sync': {
    tp: 78,
    fp: 12,
    fn: 8,
    meanError: 0.62,
    insight: '🔴 Time synchronization issue detected between sensors. Timestamp mismatch of ~50ms.',
  },
};

export default function Dashboard() {
  const [scenario, setScenario] = useState<Scenario>('normal');
  const [data, setData] = useState<any>(null);
  const frameNumber = data?.frame;
  const timestamp = data?.timestamp;

  useEffect(() => {
    fetch(`/data/${scenario}.json`)
      .then((res) => res.json())
      .then((json) => setData(json));
    }, [scenario]);

  const minutes = Math.floor(timestamp / 60);
  const seconds = (timestamp % 60).toFixed(2);

  const frameTime = timestamp
  ? `${minutes}:${seconds.padStart(5, '0')}`
  : '';

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Header */}
      <div className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-2">
            <h1 className="text-4xl font-bold text-white tracking-tight">
              Sensor Fusion Validation Agent
            </h1>
            <p className="text-slate-400 text-lg">
              Radar-Camera Fusion vs Lidar Ground Truth Analysis
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        {/* Scenario Selector */}
        <div className="mb-8">
          <h2 className="text-sm font-semibold text-slate-400 mb-4 uppercase tracking-wide">
            Select Scenario
          </h2>
          <div className="flex flex-wrap gap-3">
            {(['normal', 'false_positive', 'false_negative', 'time_delay'] as const).map(
              (s) => (
                <button
                  key={s}
                  onClick={() => setScenario(s)}
                  className={`px-4 py-2 rounded-lg font-medium transition-all ${
                    scenario === s
                      ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/50'
                      : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  {s === 'normal' && 'Normal'}
                  {s === 'false_positive' && 'False Positive'}
                  {s === 'false_negative' && 'False Negative'}
                  {s === 'time_delay' && 'Time Sync Issue'}
                </button>
              )
            )}
          </div>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
          <MetricCard
            label="True Positives"
            value={(data?.tp_rate * 100).toFixed(1)}
            unit="%"
            color="green"
            description="Correctly detected objects"
          />

          <MetricCard
            label="False Positives"
            value={(data?.fp_rate * 100).toFixed(1)}
            unit="%"
            color="red"
            description="Incorrect detections"
          />

          <MetricCard
            label="False Negatives"
            value={(data?.fn_rate * 100).toFixed(1)}
            unit="%"
            color="orange"
            description="Missed detections"
          />

          <MetricCard
            label="Mean Position Error"
            value={data?.mean_error_m?.toFixed(2)}
            unit="m"
            color="blue"
            description="Average deviation"
          />

          <MetricCard
          label="Fusion Health"
          value={data?.confidence_score}
          unit="%"
          color="blue"
          description="Overall system reliability"
          />
        </div>
        

        {/* Visualization and Insights Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Lidar vs Fusion Visualization */}
          <div className="lg:col-span-2">
            <Card className="bg-slate-800/50 border-slate-700 p-4">
              <h3 className="text-lg font-semibold text-white mb-4">
                Lidar vs Fusion Detection
              </h3>

              <div className="relative w-full h-full bg-slate-900/50 rounded-lg border border-slate-700 flex items-center justify-center overflow-hidden">
                <img
                  src={`/images/${scenario}.png`}
                  alt="Fusion Visualization"
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-2 right-2 bg-black/60 text-white text-xs px-3 py-1 rounded">
                  TP: {data?.TP} | FP: {data?.FP} | FN: {data?.FN}
                </div>
              </div>
              <p className="text-xs text-slate-400 mt-2 text-center">
                Worst-case frame selected from 400+ frames (20s log @ 50ms cycle).  
                Highlights maximum mismatch between Fusion and Lidar GT.
              </p>

              {/* Legend */}
              <div className="flex gap-8 mt-6 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded-full bg-blue-500" />
                  <span className="text-slate-300">Lidar (Ground Truth)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded-full bg-red-500" />
                  <span className="text-slate-300">Fusion Output</span>
                </div>
              </div>
            </Card>
          </div>

          {/* Insights Panel */}
          <div>
            <Card className="bg-slate-800/50 border-slate-700 p-6 h-full flex flex-col">
              <h3 className="text-lg font-semibold text-white mb-4">Insights</h3>
              <div className="flex items-start">
                <p className="text-slate-300 text-sm leading-relaxed whitespace-pre-line">
                  {data?.insight}
                </p>
              </div>
            </Card>
          </div>
        </div>

        {/* Frame Info */}
        <Card className="bg-slate-800/50 border-slate-700 p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Frame Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <p className="text-slate-400 text-sm mb-1">Frame Number</p>
              <p className="text-2xl font-bold text-blue-400">{frameNumber}</p>
            </div>
            <div>
              <p className="text-slate-400 text-sm mb-1">Timestamp</p>
              <p className="text-lg font-semibold text-slate-200">{frameTime}</p>
              <p className="text-xs text-slate-500">{timestamp}</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

interface MetricCardProps {
  label: string;
  value: number;
  unit: string;
  color: 'green' | 'red' | 'orange' | 'blue';
  description: string;
}

function MetricCard({
  label,
  value,
  unit,
  color,
  description,
}: MetricCardProps) {
  const colorClasses = {
    green: 'text-green-400',
    red: 'text-red-400',
    orange: 'text-orange-400',
    blue: 'text-blue-400',
  };

  return (
    <Card className="bg-slate-800/50 border-slate-700 p-5">
      <p className="text-slate-400 text-sm mb-2">{label}</p>
      <div className="flex items-baseline gap-1 mb-3">
        <span className={`text-4xl font-bold ${colorClasses[color]}`}>
          {value}
        </span>
        <span className="text-slate-400 text-lg">{unit}</span>
      </div>
      <p className="text-slate-500 text-xs">{description}</p>
    </Card>
  );
}
