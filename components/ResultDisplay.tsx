import React from 'react';
import type { EditedImageResult } from '../types';

interface ResultDisplayProps {
    originalImage: string | null;
    editedResult: EditedImageResult | null;
    isLoading: boolean;
    error: string | null;
}

const LoadingState: React.FC = () => (
    <div className="flex flex-col items-center justify-center h-full text-center text-gray-400">
        <svg className="animate-spin h-10 w-10 text-blue-400 mb-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        <p className="text-lg font-semibold">الذكاء الاصطناعي يقوم بتعديل صورتك...</p>
        <p className="text-sm">قد يستغرق هذا بعض الوقت.</p>
    </div>
);

const InitialState: React.FC = () => (
    <div className="flex flex-col items-center justify-center h-full text-center text-gray-500">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
        <h3 className="text-xl font-medium text-gray-300">ستظهر صورتك المعدلة هنا</h3>
        <p className="mt-1">ارفع صورة وقدم وصفًا للبدء.</p>
    </div>
)

export const ResultDisplay: React.FC<ResultDisplayProps> = ({ originalImage, editedResult, isLoading, error }) => {
    const renderContent = () => {
        if (isLoading) {
            return <LoadingState />;
        }
        if (error) {
            return (
                <div className="flex flex-col items-center justify-center h-full text-center text-red-400">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <h3 className="text-lg font-semibold">حدث خطأ</h3>
                    <p className="text-sm">{error}</p>
                </div>
            );
        }
        if (editedResult?.editedImage) {
            return (
                <div className="w-full h-full flex flex-col">
                    <div className="flex-grow w-full aspect-video relative bg-gray-700/50 rounded-lg overflow-hidden">
                        <img src={editedResult.editedImage} alt="Edited result" className="w-full h-full object-contain" />
                    </div>
                    {editedResult.text && (
                        <div className="mt-4 p-3 bg-gray-700 rounded-lg">
                            <p className="text-sm text-gray-300 italic text-right">{editedResult.text}</p>
                        </div>
                    )}
                </div>
            );
        }
        return <InitialState />;
    };

    return (
        <div className="w-full h-full flex flex-col">
            <h2 className="text-xl font-semibold text-gray-100 mb-3 flex-shrink-0">٣. النتيجة</h2>
            <div className="flex-grow w-full min-h-[300px] border-2 border-dashed border-gray-600 rounded-lg p-4 bg-gray-900/50">
                {renderContent()}
            </div>
        </div>
    );
};