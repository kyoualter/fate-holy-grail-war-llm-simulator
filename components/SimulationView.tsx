
import React, { useEffect, useRef } from 'react';
import { LogEntry } from '../types';

interface SimulationViewProps {
  logEntries: LogEntry[];
  isLoading: boolean;
}

const LoadingSkeleton: React.FC = () => (
    <div className="space-y-2 animate-pulse">
        <div className="h-4 bg-gray-700 rounded w-3/4"></div>
        <div className="h-4 bg-gray-700 rounded w-full"></div>
        <div className="h-4 bg-gray-700 rounded w-5/6"></div>
    </div>
);


const SimulationView: React.FC<SimulationViewProps> = ({ logEntries, isLoading }) => {
  const endOfLogsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endOfLogsRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logEntries]);

  return (
    <div className="h-full flex flex-col">
      <h2 className="text-2xl font-bold mb-4 text-red-400 flex-shrink-0">War Chronicle</h2>
      <div className="flex-grow overflow-y-auto pr-2 font-mono text-gray-300 space-y-6">
        {logEntries.map((entry, index) => (
          <div key={entry.id} className="border-l-2 border-red-800/50 pl-4">
            <p className="whitespace-pre-wrap leading-relaxed">{entry.narration}</p>
          </div>
        ))}
        {isLoading && (
            <div className="border-l-2 border-red-800/50 pl-4">
                <LoadingSkeleton />
            </div>
        )}
        <div ref={endOfLogsRef} />
      </div>
       {logEntries.length === 0 && !isLoading && (
        <div className="flex-grow flex items-center justify-center">
          <p className="text-gray-500 text-lg">The stage is set. The actors are awaited.</p>
        </div>
      )}
    </div>
  );
};

export default SimulationView;
