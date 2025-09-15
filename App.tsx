import React, { useState, useCallback, useEffect } from 'react';
import { Header } from './components/Header';
import { ImageInput } from './components/ImageInput';
import { PromptControls } from './components/PromptControls';
import { ResultDisplay } from './components/ResultDisplay';
import { editImage } from './services/geminiService';
import type { EditedImageResult } from './types';
import { InstallPWAButton } from './components/InstallPWAButton';

const App: React.FC = () => {
  const [originalImage, setOriginalImage] = useState<string | null>(null);
  const [originalImageMimeType, setOriginalImageMimeType] = useState<string | null>(null);
  const [prompt, setPrompt] = useState<string>('');
  const [editedResult, setEditedResult] = useState<EditedImageResult | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [installPrompt, setInstallPrompt] = useState<any>(null);

  useEffect(() => {
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setInstallPrompt(e);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    const handleAppInstalled = () => {
        setInstallPrompt(null);
    };

    window.addEventListener('appinstalled', handleAppInstalled);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, []);

  const handleImageUpload = (file: File) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      setOriginalImage(reader.result as string);
      setOriginalImageMimeType(file.type);
      setEditedResult(null); 
      setError(null);
    };
    reader.onerror = () => {
        setError("فشل في قراءة ملف الصورة.");
    }
    reader.readAsDataURL(file);
  };

  const handleSubmit = useCallback(async (promptOverride?: string) => {
    const finalPrompt = promptOverride || prompt;
    if (!originalImage || !finalPrompt || !originalImageMimeType) {
      setError('يرجى رفع صورة وتقديم تعليمات التعديل.');
      return;
    }

    if (!navigator.onLine) {
        setError('لا يوجد اتصال بالإنترنت. يرجى التحقق من اتصالك والمحاولة مرة أخرى.');
        return;
    }

    setIsLoading(true);
    setError(null);
    setEditedResult(null);

    try {
      // The `originalImage` is a data URL like "data:image/png;base64,iVBORw..."
      // We need to extract just the base64 part.
      const base64Data = originalImage.split(',')[1];
      const result = await editImage(base64Data, originalImageMimeType, finalPrompt);
      setEditedResult(result);
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : 'حدث خطأ غير معروف أثناء تعديل الصورة.');
    } finally {
      setIsLoading(false);
    }
  }, [originalImage, prompt, originalImageMimeType]);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 flex flex-col items-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-7xl relative">
        {installPrompt && (
            <InstallPWAButton 
                deferredPrompt={installPrompt} 
                onInstall={() => setInstallPrompt(null)} 
            />
        )}
        <Header />
        <main className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="flex flex-col space-y-6 bg-gray-800 p-6 rounded-2xl border border-gray-700 shadow-lg">
            <ImageInput onImageUpload={handleImageUpload} originalImage={originalImage} />
            {originalImage && (
                <PromptControls 
                    prompt={prompt} 
                    setPrompt={setPrompt} 
                    onSubmit={handleSubmit}
                    isLoading={isLoading}
                />
            )}
          </div>
          <div className="flex flex-col bg-gray-800 p-6 rounded-2xl border border-gray-700 shadow-lg">
            <ResultDisplay 
                originalImage={originalImage}
                editedResult={editedResult}
                isLoading={isLoading}
                error={error}
            />
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
