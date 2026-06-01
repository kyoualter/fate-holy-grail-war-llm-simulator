
import { GoogleGenAI, Type } from "@google/genai";
import { CharacterPair, GeminiResponse } from '../types';
import { SYSTEM_INSTRUCTION } from '../constants';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const eventSchema = {
  type: Type.OBJECT,
  properties: {
    narration: { 
      type: Type.STRING, 
      description: 'A dramatic, third-person narration of the event, written in a dark, epic style. Should be 3-5 sentences long.' 
    },
    summary: { 
      type: Type.STRING, 
      description: 'A brief, one-sentence summary of what happened. This will be used as context for the next turn.' 
    },
    eliminated: {
      type: Type.ARRAY,
      description: 'An array of the full names of Masters or Servants who were eliminated in this event. Only include names if they were eliminated in THIS event.',
      items: { type: Type.STRING }
    },
    commandSealsUsed: {
      type: Type.ARRAY,
      description: 'An array of objects indicating which Master used Command Seals and how many. Only include if used in this event.',
      items: {
        type: Type.OBJECT,
        properties: {
          masterName: { type: Type.STRING },
          count: { type: Type.INTEGER }
        },
        required: ['masterName', 'count'],
      }
    }
  },
  required: ['narration', 'summary', 'eliminated', 'commandSealsUsed']
};


const buildPrompt = (roster: CharacterPair[], commandSeals: Record<string, number>, history: string[]): string => {
  const activeRoster = roster.filter(p => !p.master.isEliminated);
  
  const rosterStatus = activeRoster.map(p => 
    `${p.master.name} (Master) & ${p.servant.name} (${p.servant.class})`
  ).join('\n');

  const sealsStatus = activeRoster.map(p => 
    `${p.master.name}: ${commandSeals[p.master.name]} seals remaining`
  ).join('\n');

  const historySummary = history.length > 0 ? history.join('\n') : 'The war has just begun.';

  return `
This is the current state of the Holy Grail War. Generate the next event.

**Active Participants:**
${rosterStatus}

**Command Seal Status:**
${sealsStatus}

**Previous Events (Summary):**
${historySummary}

**Task:**
Narrate the next significant event. It could be a battle, an investigation, a betrayal, or a tense dialogue. Focus on a small number of characters to keep the narrative focused. The event must logically follow from the current state and previous events. Be dramatic and decisive. If a character is to be eliminated, state it clearly in the 'eliminated' field. If a Master uses a Command Seal, reflect it in the 'commandSealsUsed' field. If it is the first or second turn, an elimination is less likely, but not impossible. Make the story engaging.
  `;
};

export const generateNextEvent = async (roster: CharacterPair[], commandSeals: Record<string, number>, history: string[]): Promise<GeminiResponse> => {
  const prompt = buildPrompt(roster, commandSeals, history);

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        responseMimeType: "application/json",
        responseSchema: eventSchema,
        temperature: 0.9,
      },
    });

    const jsonText = response.text.trim();
    // Gemini with JSON schema might still wrap the output in markdown backticks
    const cleanedJsonText = jsonText.replace(/^```json\s*|```$/g, '');
    const result = JSON.parse(cleanedJsonText);
    
    // Validate the structure a bit, since Gemini can sometimes omit optional fields
    return {
      narration: result.narration || "A strange silence falls over the city.",
      summary: result.summary || "An unknown event occurred.",
      eliminated: result.eliminated || [],
      commandSealsUsed: result.commandSealsUsed || [],
    };
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    if (error instanceof Error) {
        throw new Error(`Gemini API Error: ${error.message}`);
    }
    throw new Error("An unknown error occurred while communicating with the Gemini API.");
  }
};
