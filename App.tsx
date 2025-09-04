
import React, { useState, useCallback } from 'react';
import { editImage } from './services/geminiService';
import { fileToBase64 } from './utils/fileUtils';
import type { FileInfo } from './types';
import Header from './components/Header';
import ControlPanel from './components/ControlPanel';
import ImageDisplay from './components/ImageDisplay';
import { DownloadIcon } from './components/icons/DownloadIcon';
import { ResetIcon } from './components/icons/ResetIcon';

const App: React.FC = () => {
  const [originalImage, setOriginalImage] = useState<FileInfo | null>(null);
  const [editedImage, setEditedImage] = useState<string | null>(null);
  const [prompt, setPrompt] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleImageUpload = useCallback(async (file: File) => {
    handleReset();
    try {
      const fileInfo = await fileToBase64(file);
      setOriginalImage(fileInfo);
    } catch (err) {
      setError('Failed to read image file. Please try another one.');
      console.error(err);
    }
  }, []);

  const handleGenerate = useCallback(async () => {
    if (!originalImage || !prompt.trim()) {
      setError('Please upload an image and enter a prompt.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setEditedImage(null);

    try {
      const result = await editImage(originalImage.base64, originalImage.mimeType, prompt);
      if (result && result.imageData) {
        setEditedImage(`data:${result.mimeType || 'image/png'};base64,${result.imageData}`);
      } else {
        setError('The AI did not return an image. It might have refused the request. Please try a different prompt.');
      }
    } catch (err) {
      setError('An error occurred while generating the image. Please try again.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [originalImage, prompt]);

  const handleReset = useCallback(() => {
    setOriginalImage(null);
    setEditedImage(null);
    setPrompt('');
    setIsLoading(false);
    setError(null);
  }, []);
  
  const handleDownload = () => {
    if (!editedImage) return;
    const link = document.createElement('a');
    link.href = editedImage;
    link.download = 'edited-image.png';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };


  return (
    <div className="min-h-screen bg-brand-bg text-primary-text font-sans flex flex-col items-center p-4 selection:bg-brand-pink selection:text-white">
      <Header />
      <main className="w-full max-w-7xl flex flex-col lg:flex-row gap-8 p-4 md:p-8">
        <div className="w-full lg:w-1/3 flex-shrink-0">
          <ControlPanel
            onImageUpload={handleImageUpload}
            prompt={prompt}
            setPrompt={setPrompt}
            onGenerate={handleGenerate}
            isLoading={isLoading}
            imageUploaded={!!originalImage}
          />
        </div>
        <div className="w-full lg:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-8">
          <ImageDisplay title="Original" imageUrl={originalImage?.url} />
          <div className="relative">
            <ImageDisplay title="Edited with AI" imageUrl={editedImage} isLoading={isLoading} />
             {editedImage && !isLoading && (
              <div className="absolute top-4 right-4 flex gap-2">
                <button
                    onClick={handleDownload}
                    className="p-2 bg-white/10 rounded-full text-white hover:bg-white/20 transition-all duration-300 backdrop-blur-sm"
                    aria-label="Download image"
                >
                    <DownloadIcon />
                </button>
                 <button
                    onClick={handleReset}
                    className="p-2 bg-white/10 rounded-full text-white hover:bg-white/20 transition-all duration-300 backdrop-blur-sm"
                    aria-label="Reset"
                >
                    <ResetIcon />
                </button>
              </div>
            )}
          </div>
        </div>
      </main>
      {error && (
        <div className="fixed bottom-5 left-1/2 -translate-x-1/2 bg-red-500/80 text-white py-2 px-4 rounded-lg backdrop-blur-sm animate-fade-in">
          {error}
        </div>
      )}
    </div>
  );
};

export default App;
