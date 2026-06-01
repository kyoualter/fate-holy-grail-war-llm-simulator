
import React, { useState, useCallback, useMemo, useEffect } from 'react';
import { CharacterPair, GameState, LogEntry, ServantClass } from './types';
import RosterManager from './components/RosterManager';
import AddCharacterForm from './components/AddCharacterForm';
import SimulationView from './components/SimulationView';
import ControlPanel from './components/ControlPanel';
import { generateNextEvent } from './services/geminiService';

const App: React.FC = () => {
  const [roster, setRoster] = useState<CharacterPair[]>([]);
  const [logEntries, setLogEntries] = useState<LogEntry[]>([]);
  const [gameState, setGameState] = useState<GameState>('pre-game');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [commandSeals, setCommandSeals] = useState<Record<string, number>>({});
  const [error, setError] = useState<string | null>(null);

  const addCharacter = (masterName: string, servantName: string, servantClass: ServantClass) => {
    if (roster.some(p => p.master.name.toLowerCase() === masterName.toLowerCase() || p.servant.name.toLowerCase() === servantName.toLowerCase())) {
      alert("A character with that name already exists.");
      return;
    }

    const newCharacter: CharacterPair = {
      id: `char-${Date.now()}`,
      master: { name: masterName, isEliminated: false },
      servant: { name: servantName, class: servantClass, isEliminated: false },
    };
    setRoster(prev => [...prev, newCharacter]);
    setCommandSeals(prev => ({ ...prev, [masterName]: 3 }));
  };

  const handleReset = () => {
    setRoster([]);
    setLogEntries([]);
    setGameState('pre-game');
    setIsLoading(false);
    setCommandSeals({});
    setError(null);
  };
  
  const handleStart = useCallback(() => {
    if (roster.length < 2) return;
    setGameState('running');
    setLogEntries([{
      id: 'log-start',
      narration: 'The Holy Grail War begins. The chosen Masters have summoned their Servants, and the moonlight city now serves as a battlefield for the ultimate prize. Fuyuki holds its breath...',
      summary: 'The war has just begun.'
    }]);
  }, [roster.length]);

  const handleNextTurn = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    const history = logEntries.map(l => l.summary);

    try {
      const response = await generateNextEvent(roster, commandSeals, history);
      
      setLogEntries(prev => [...prev, { id: `log-${Date.now()}`, narration: response.narration, summary: response.summary }]);
      
      setRoster(prev => prev.map(charPair => {
        const masterName = charPair.master.name;
        const servantName = charPair.servant.name;
        
        const isMasterEliminated = response.eliminated.some(e => e.toLowerCase() === masterName.toLowerCase());
        const isServantEliminated = response.eliminated.some(e => e.toLowerCase() === servantName.toLowerCase());
        
        return {
          ...charPair,
          master: { ...charPair.master, isEliminated: charPair.master.isEliminated || isMasterEliminated || isServantEliminated },
          servant: { ...charPair.servant, isEliminated: charPair.servant.isEliminated || isServantEliminated || isMasterEliminated },
        };
      }));

      setCommandSeals(prev => {
        const newSeals = { ...prev };
        response.commandSealsUsed.forEach(usage => {
          if (newSeals[usage.masterName] !== undefined) {
            newSeals[usage.masterName] = Math.max(0, newSeals[usage.masterName] - usage.count);
          }
        });
        return newSeals;
      });
      
    } catch (e) {
      console.error("Failed to generate next event:", e);
      const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
      setError(`Failed to retrieve next event. The Grail's connection is unstable. Please try again. Details: ${errorMessage}`);
    } finally {
      setIsLoading(false);
    }
  }, [roster, logEntries, commandSeals]);

  const activePairs = useMemo(() => {
    return roster.filter(p => !p.master.isEliminated && !p.servant.isEliminated);
  }, [roster]);
  
  useEffect(() => {
    if (gameState === 'running' && roster.length > 0 && activePairs.length <= 1) {
      setGameState('ended');
      if (activePairs.length === 1) {
        const winner = activePairs[0];
        setLogEntries(prev => [...prev, {
          id: 'log-end-winner',
          narration: `The war is over. ${winner.master.name} and ${winner.servant.name}, the ${winner.servant.class}, are the last ones standing. They have claimed the Holy Grail.`,
          summary: 'The war ended with a winner.'
        }]);
      } else {
        setLogEntries(prev => [...prev, {
          id: 'log-end-no-winner',
          narration: 'The war has ended in a bitter stalemate. All participants have been eliminated, and the Holy Grail remains unclaimed, waiting for the next cycle.',
          summary: 'The war ended with no winner.'
        }]);
      }
    }
  }, [activePairs, roster.length, gameState]);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 p-4 sm:p-6 lg:p-8 flex flex-col lg:flex-row gap-8">
      <aside className="w-full lg:w-1/3 xl:w-1/4 flex-shrink-0 flex flex-col gap-6">
        <h1 className="text-3xl sm:text-4xl font-bold text-red-500 tracking-wider text-center lg:text-left">Fate/Simulacrum</h1>
        {gameState === 'pre-game' && <AddCharacterForm onAddCharacter={addCharacter} />}
        <RosterManager roster={roster} commandSeals={commandSeals} />
        <ControlPanel
          gameState={gameState}
          onStart={handleStart}
          onNext={handleNextTurn}
          onReset={handleReset}
          isLoading={isLoading}
          canStart={roster.length >= 2}
          rosterSize={roster.length}
        />
      </aside>
      <main className="flex-1 bg-gray-800/50 border border-gray-700 rounded-lg p-4 sm:p-6 shadow-2xl shadow-black/30 flex flex-col">
        {error && <div className="bg-red-900/50 border border-red-700 text-red-200 p-4 rounded-md mb-4 font-mono text-sm">{error}</div>}
        <SimulationView logEntries={logEntries} isLoading={isLoading} />
      </main>
    </div>
  );
};

export default App;
