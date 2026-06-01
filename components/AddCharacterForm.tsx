
import React, { useState } from 'react';
import { ServantClass } from '../types';
import { SERVANT_CLASSES } from '../constants';

interface AddCharacterFormProps {
  onAddCharacter: (masterName: string, servantName: string, servantClass: ServantClass) => void;
}

const AddCharacterForm: React.FC<AddCharacterFormProps> = ({ onAddCharacter }) => {
  const [masterName, setMasterName] = useState('');
  const [servantName, setServantName] = useState('');
  const [servantClass, setServantClass] = useState<ServantClass>(SERVANT_CLASSES[0]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!masterName.trim() || !servantName.trim()) {
      alert('Master and Servant names cannot be empty.');
      return;
    }
    onAddCharacter(masterName, servantName, servantClass);
    setMasterName('');
    setServantName('');
  };

  return (
    <div className="bg-gray-800/70 border border-gray-700 p-4 rounded-lg shadow-lg">
      <h2 className="text-xl font-bold mb-4 text-red-400">Add Participants</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="masterName" className="block text-sm font-medium text-gray-400 mb-1">Master Name</label>
          <input
            type="text"
            id="masterName"
            value={masterName}
            onChange={(e) => setMasterName(e.target.value)}
            className="w-full bg-gray-900 border border-gray-600 rounded-md px-3 py-2 text-gray-200 focus:ring-red-500 focus:border-red-500 transition"
            placeholder="e.g., Kayneth El-Melloi"
          />
        </div>
        <div>
          <label htmlFor="servantName" className="block text-sm font-medium text-gray-400 mb-1">Servant Name</label>
          <input
            type="text"
            id="servantName"
            value={servantName}
            onChange={(e) => setServantName(e.target.value)}
            className="w-full bg-gray-900 border border-gray-600 rounded-md px-3 py-2 text-gray-200 focus:ring-red-500 focus:border-red-500 transition"
            placeholder="e.g., Diarmuid Ua Duibhne"
          />
        </div>
        <div>
          <label htmlFor="servantClass" className="block text-sm font-medium text-gray-400 mb-1">Servant Class</label>
          <select
            id="servantClass"
            value={servantClass}
            onChange={(e) => setServantClass(e.target.value as ServantClass)}
            className="w-full bg-gray-900 border border-gray-600 rounded-md px-3 py-2 text-gray-200 focus:ring-red-500 focus:border-red-500 transition"
          >
            {SERVANT_CLASSES.map(sClass => (
              <option key={sClass} value={sClass}>{sClass}</option>
            ))}
          </select>
        </div>
        <button
          type="submit"
          className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-md transition duration-300 ease-in-out transform hover:scale-105"
        >
          Summon Servant
        </button>
      </form>
    </div>
  );
};

export default AddCharacterForm;
