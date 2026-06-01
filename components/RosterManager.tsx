
import React from 'react';
import { CharacterPair } from '../types';
import CommandSealIcon from './icons/CommandSealIcon';

interface RosterManagerProps {
  roster: CharacterPair[];
  commandSeals: Record<string, number>;
}

const RosterManager: React.FC<RosterManagerProps> = ({ roster, commandSeals }) => {
  if (roster.length === 0) {
    return (
       <div className="bg-gray-800/70 border border-gray-700 p-4 rounded-lg shadow-lg text-center">
        <h2 className="text-xl font-bold mb-2 text-red-400">Roster</h2>
        <p className="text-gray-400">Awaiting participants for the War...</p>
      </div>
    )
  }
  
  return (
    <div className="bg-gray-800/70 border border-gray-700 p-4 rounded-lg shadow-lg flex-grow">
      <h2 className="text-xl font-bold mb-4 text-red-400">Roster</h2>
      <div className="space-y-3">
        {roster.map(pair => {
          const isEliminated = pair.master.isEliminated || pair.servant.isEliminated;
          const sealCount = commandSeals[pair.master.name] ?? 0;

          return (
            <div
              key={pair.id}
              className={`p-3 rounded-md transition-all duration-300 ${isEliminated ? 'bg-gray-900/50 opacity-50' : 'bg-gray-900'}`}
            >
              <div className="flex justify-between items-center">
                <div>
                  <h3 className={`font-bold text-lg ${isEliminated ? 'text-gray-500 line-through' : 'text-gray-100'}`}>
                    {pair.master.name}
                  </h3>
                  <p className={`text-sm ${isEliminated ? 'text-gray-600 line-through' : 'text-red-400'}`}>
                    {pair.servant.class} - {pair.servant.name}
                  </p>
                </div>
                {!isEliminated && (
                  <div className="flex items-center space-x-1" title={`${sealCount} Command Seals remaining`}>
                    {[...Array(sealCount)].map((_, i) => <CommandSealIcon key={i} className="h-5 w-5 text-red-500" />)}
                    {[...Array(3 - sealCount)].map((_, i) => <CommandSealIcon key={i} className="h-5 w-5 text-gray-700" />)}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default RosterManager;
