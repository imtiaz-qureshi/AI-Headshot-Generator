
import React from 'react';

interface ResultDisplayProps {
  generatedImage: string | null;
  isLoading: boolean;
  error: string | null;
}

const LoadingState: React.FC = () => {
    const messages = [
        "Polishing your look...",
        "Adjusting the lighting...",
        "Finding your best angle...",
        "Generating your professional image...",
        "This can take a moment..."
    ];
    const [message, setMessage] = React.useState(messages[0]);

    React.useEffect(() => {
        const intervalId = setInterval(() => {
            setMessage(messages[Math.floor(Math.random() * messages.length)]);
        }, 2500);
        return () => clearInterval(intervalId);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return (
        <div className="flex flex-col items-center justify-center h-full text-center">
            <div className="w-16 h-16 border-4 border-blue-500 border-dashed rounded-full animate-spin"></div>
            <p className="mt-4 text-slate-600 dark:text-slate-400 font-semibold">{message}</p>
        </div>
    );
};

const InitialState: React.FC = () => (
  <div className="flex flex-col items-center justify-center h-full text-center text-slate-500 dark:text-slate-400">
     <svg xmlns="http://www.w3.org/2000/svg" className="h-20 w-20 mb-4 opacity-50" viewBox="0 0 20 20" fill="currentColor">
      <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
    </svg>
    <h3 className="text-xl font-semibold">Your generated headshot will appear here</h3>
    <p className="mt-2 max-w-sm">Upload a photo and click "Generate" to see the magic happen.</p>
  </div>
);


export const ResultDisplay: React.FC<ResultDisplayProps> = ({ generatedImage, isLoading, error }) => {
    
  const handleDownload = () => {
    if (!generatedImage) return;
    const link = document.createElement('a');
    link.href = generatedImage;
    link.download = 'professional-headshot.png';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="w-full aspect-square bg-slate-100 dark:bg-slate-700 rounded-lg flex items-center justify-center p-4 relative overflow-hidden">
      {isLoading && <LoadingState />}
      {error && !isLoading && (
        <div className="text-center text-red-500 p-4 bg-red-100 dark:bg-red-900/20 rounded-lg">
          <h3 className="font-bold text-lg">Generation Failed</h3>
          <p>{error}</p>
        </div>
      )}
      {!isLoading && !error && generatedImage && (
        <>
            <img src={generatedImage} alt="Generated Headshot" className="w-full h-full object-contain rounded-md" />
            <button
                onClick={handleDownload}
                className="absolute bottom-4 right-4 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm text-slate-800 dark:text-white font-semibold py-2 px-4 rounded-lg shadow-md hover:bg-white dark:hover:bg-slate-900 transition-colors"
            >
                Download
            </button>
        </>
      )}
      {!isLoading && !error && !generatedImage && <InitialState />}
    </div>
  );
};
