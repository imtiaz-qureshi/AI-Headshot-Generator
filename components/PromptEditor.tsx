
import React from 'react';

interface PromptEditorProps {
  prompt: string;
  setPrompt: (prompt: string) => void;
}

export const PromptEditor: React.FC<PromptEditorProps> = ({ prompt, setPrompt }) => {
  return (
    <div>
      <label htmlFor="prompt" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
        Prompt (describe your desired headshot)
      </label>
      <textarea
        id="prompt"
        rows={6}
        className="w-full p-3 bg-slate-50 dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors dark:text-white"
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        placeholder="e.g., A professional headshot wearing a blue blazer..."
      />
    </div>
  );
};
