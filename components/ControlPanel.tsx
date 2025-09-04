
import React, { useRef } from 'react';
import { UploadIcon } from './icons/UploadIcon';
import { SparklesIcon } from './icons/SparklesIcon';

interface ControlPanelProps {
  onImageUpload: (file: File) => void;
  prompt: string;
  setPrompt: (prompt: string) => void;
  onGenerate: () => void;
  isLoading: boolean;
  imageUploaded: boolean;
}

const ControlPanel: React.FC<ControlPanelProps> = ({
  onImageUpload,
  prompt,
  setPrompt,
  onGenerate,
  isLoading,
  imageUploaded,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      onImageUpload(e.target.files[0]);
    }
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="bg-surface p-6 rounded-2xl shadow-lg space-y-6 sticky top-8 animate-fade-in">
      <div>
        <h2 className="text-lg font-semibold text-primary-text mb-2">1. Upload Image</h2>
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          className="hidden"
          accept="image/png, image/jpeg, image/webp"
        />
        <button
          onClick={handleUploadClick}
          className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-white/5 border-2 border-dashed border-white/20 rounded-lg text-secondary-text hover:border-brand-purple hover:text-primary-text transition-all duration-300"
        >
          <UploadIcon />
          <span>{imageUploaded ? 'Image Selected' : 'Choose an image'}</span>
        </button>
      </div>

      <div>
        <h2 className="text-lg font-semibold text-primary-text mb-2">2. Describe Your Edit</h2>
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="e.g., 'add a futuristic helmet to the person', 'make the sky look like a galaxy', 'turn the dog into a robot'"
          className="w-full h-32 p-3 bg-white/5 border border-white/20 rounded-lg text-primary-text focus:ring-2 focus:ring-brand-purple focus:border-brand-purple outline-none transition-all duration-300 resize-none"
          disabled={!imageUploaded}
        />
      </div>

      <button
        onClick={onGenerate}
        disabled={isLoading || !prompt.trim() || !imageUploaded}
        className="w-full flex items-center justify-center gap-3 text-lg font-bold px-6 py-4 rounded-lg bg-gradient-to-r from-brand-purple to-brand-pink text-white disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-xl hover:shadow-brand-purple/20 transition-all duration-300 transform hover:-translate-y-1"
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
          <>
            <SparklesIcon />
            Generate
          </>
        )}
      </button>
    </div>
  );
};

export default ControlPanel;
