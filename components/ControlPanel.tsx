
import React from 'react';
import { GameState } from '../types';

interface ControlPanelProps {
  gameState: GameState;
  isLoading: boolean;
  canStart: boolean;
  rosterSize: number;
  onStart: () => void;
  onNext: () => void;
  onReset: () => void;
}

const ControlPanel: React.FC<ControlPanelProps> = ({
  gameState,
  isLoading,
  canStart,
  rosterSize,
  onStart,
  onNext,
  onReset
}) => {
  
  const baseButtonClass = "w-full text-white font-bold py-3 px-4 rounded-md transition duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900";
  const primaryButtonClass = "bg-red-600 hover:bg-red-700 disabled:bg-red-900/50 disabled:text-gray-500 disabled:cursor-not-allowed";
  const secondaryButtonClass = "bg-gray-700 hover:bg-gray-600";
  const loadingButtonClass = "bg-red-800 cursor-wait flex items-center justify-center";

  return (
    <div className="space-y-4 p-4 bg-gray-800/70 border border-gray-700 rounded-lg">
      {gameState === 'pre-game' && (
        <button
          onClick={onStart}
          disabled={!canStart || isLoading}
          className={`${baseButtonClass} ${primaryButtonClass}`}
        >
          Begin The War
        </button>
      )}
      {gameState === 'running' && (
        <button
          onClick={onNext}
          disabled={isLoading}
          className={`${baseButtonClass} ${isLoading ? loadingButtonClass : primaryButtonClass}`}
        >
          {isLoading ? (
            <>
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Awaiting Fate...
            </>
          ) : (
            'Advance to Next Event'
          )}
        </button>
      )}
      {(gameState === 'ended' || rosterSize > 0) && (
        <button onClick={onReset} className={`${baseButtonClass} ${secondaryButtonClass}`}>
          {gameState === 'ended' ? 'Begin a New War' : 'Reset Roster'}
        </button>
      )}
    </div>
  );
};

export default ControlPanel;
