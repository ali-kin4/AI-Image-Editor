
import React from 'react';
import { SparklesIcon } from './icons/SparklesIcon';

interface ImageDisplayProps {
  title: string;
  imageUrl?: string | null;
  isLoading?: boolean;
}

const LoadingSpinner: React.FC = () => (
    <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/50 backdrop-blur-md z-10">
        <div className="w-16 h-16 border-4 border-dashed rounded-full animate-spin border-brand-purple"></div>
        <p className="text-primary-text mt-4 text-lg">AI is thinking...</p>
    </div>
);


const Placeholder: React.FC = () => (
    <div className="w-full h-full flex flex-col items-center justify-center text-center text-secondary-text p-4">
        <SparklesIcon className="w-12 h-12 mb-4 opacity-30" />
        <h3 className="font-semibold text-primary-text">AI Edited Image</h3>
        <p className="text-sm">Your generated image will appear here.</p>
    </div>
);


const ImageDisplay: React.FC<ImageDisplayProps> = ({ title, imageUrl, isLoading = false }) => {
  return (
    <div className="w-full aspect-square bg-surface rounded-2xl shadow-lg flex flex-col overflow-hidden animate-fade-in">
      <h3 className="text-lg font-semibold p-4 border-b border-white/10">{title}</h3>
      <div className="flex-grow relative flex items-center justify-center">
        {isLoading && <LoadingSpinner />}
        {imageUrl ? (
          <img src={imageUrl} alt={title} className="object-contain w-full h-full" />
        ) : (
          !isLoading && <Placeholder />
        )}
      </div>
    </div>
  );
};

export default ImageDisplay;
