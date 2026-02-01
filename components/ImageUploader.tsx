
import React, { useRef, useState } from 'react';
import { PhotoIcon, XMarkIcon } from './Icons';

interface Props {
  onImageSelect: (base64: string) => void;
  currentImage: string | null;
  isLoading: boolean;
}

const ImageUploader: React.FC<Props> = ({ onImageSelect, currentImage, isLoading }) => {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFile = (file: File) => {
    if (!file.type.startsWith('image/')) return;
    
    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      onImageSelect(result);
    };
    reader.readAsDataURL(file);
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files?.[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      handleFile(e.target.files[0]);
    }
  };

  return (
    <div className="relative">
      {currentImage ? (
        <div className="relative group rounded-xl overflow-hidden border border-slate-700 bg-slate-800">
          <img 
            src={currentImage} 
            alt="UI Preview" 
            className="w-full h-auto max-h-[500px] object-contain block"
          />
          {!isLoading && (
            <button
              onClick={() => onImageSelect('')}
              className="absolute top-3 right-3 p-2 bg-red-500 text-white rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <XMarkIcon className="w-4 h-4" />
            </button>
          )}
          {isLoading && (
            <div className="absolute inset-0 bg-slate-950/60 backdrop-blur-[2px] flex items-center justify-center">
              <div className="flex flex-col items-center gap-3">
                <div className="w-10 h-10 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
                <span className="text-white font-medium text-sm">Processing...</span>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div
          onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={onDrop}
          onClick={() => fileInputRef.current?.click()}
          className={`
            relative cursor-pointer h-64 border-2 border-dashed rounded-2xl flex flex-col items-center justify-center gap-4 transition-all
            ${isDragging ? 'border-indigo-500 bg-indigo-500/5' : 'border-slate-700 hover:border-slate-600 bg-slate-800/50'}
          `}
        >
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={onFileChange} 
            accept="image/*" 
            className="hidden" 
          />
          <div className="p-4 bg-slate-800 rounded-full text-slate-400 group-hover:text-indigo-400 transition-colors">
            <PhotoIcon className="w-8 h-8" />
          </div>
          <div className="text-center px-6">
            <p className="text-white font-medium mb-1">Click to upload or drag & drop</p>
            <p className="text-sm text-slate-500">PNG, JPG or WEBP (max. 10MB)</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default ImageUploader;
