
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { ImageUploader } from './components/ImageUploader';
import { ResultDisplay } from './components/ResultDisplay';
import { PromptEditor } from './components/PromptEditor';
import { generateHeadshot } from './services/geminiService';

const DEFAULT_PROMPT = "Convert this into a professional headshot. The subject should be wearing professional business attire like a dark suit or blazer. The background should be a simple, out-of-focus neutral-colored office or studio setting. Maintain the subject's facial features and expression accurately. The lighting should be soft and flattering, suitable for a corporate profile photo on LinkedIn.";

export default function App() {
  const [originalImage, setOriginalImage] = useState<File | null>(null);
  const [originalImagePreview, setOriginalImagePreview] = useState<string | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [prompt, setPrompt] = useState<string>(DEFAULT_PROMPT);
  const [apiKey, setApiKey] = useState<string>("");

  const handleImageSelect = (file: File) => {
    setOriginalImage(file);
    setGeneratedImage(null);
    setError(null);
    const reader = new FileReader();
    reader.onloadend = () => {
      setOriginalImagePreview(reader.result as string);
    };
    reader.readAsDataURL(file);
  };
  
  const handleGenerateClick = useCallback(async () => {
    if (!originalImage) {
      setError("Please upload an image first.");
      return;
    }
    if (!apiKey.trim()) {
      setError("Please enter your Gemini API key.");
      return;
    }

    setIsLoading(true);
    setGeneratedImage(null);
    setError(null);

    try {
      const resultBase64 = await generateHeadshot(originalImage, prompt, apiKey);
      setGeneratedImage(`data:image/png;base64,${resultBase64}`);
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : "An unknown error occurred. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }, [originalImage, prompt]);

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-900 font-sans p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <Header />
        <main className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-6 flex flex-col gap-6">
            <h1 className="text-3xl font-bold text-slate-800 dark:text-white">0. BYO Gemini API KEY</h1>
            <p className="text-slate-600 dark:text-slate-300">
              This app uses Google Gemini to generate professional headshots. You need to provide your own Gemini API key to use the service. Get your API key from the <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Google Generative AI Developer Console</a>.
              <br /><br />
              </p>
              <input type="text" id="geminiApiKey" name="geminiApiKey" placeholder="Enter your Gemini API key" value={apiKey} onChange={(e) => setApiKey(e.target.value)}></input>
            <h2 className="text-2xl font-bold text-slate-800 dark:text-white">1. Upload Your Photo</h2>
            <ImageUploader onImageSelect={handleImageSelect} previewUrl={originalImagePreview} />
            
            <h2 className="text-2xl font-bold text-slate-800 dark:text-white mt-4">2. Customize Your Headshot</h2>
            <PromptEditor prompt={prompt} setPrompt={setPrompt} />
            
            <button
              onClick={handleGenerateClick}
              disabled={!originalImage || isLoading || !apiKey.trim()}
              className="w-full mt-4 flex items-center justify-center bg-blue-600 hover:bg-blue-700 disabled:bg-slate-400 disabled:cursor-not-allowed text-white font-bold py-3 px-6 rounded-lg text-lg transition-all duration-300 transform hover:scale-105 disabled:scale-100 focus:outline-none focus:ring-4 focus:ring-blue-300 dark:focus:ring-blue-800"
            >
              {isLoading ? (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Generating...
                </>
              ) : (
                "✨ Generate Professional Headshot"
              )}
            </button>
          </div>
          
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-6">
            <h2 className="text-2xl font-bold text-slate-800 dark:text-white mb-6">3. Your Result</h2>
            <ResultDisplay generatedImage={generatedImage} isLoading={isLoading} error={error} />
          </div>
        </main>
      </div>
    </div>
  );
}
