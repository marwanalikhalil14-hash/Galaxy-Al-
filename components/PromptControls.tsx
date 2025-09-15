import React, { useState } from 'react';
import { EXAMPLE_PROMPTS, GALAXY_AI_PROMPT, ULTRA_ENHANCE_PROMPT } from '../constants';

interface PromptControlsProps {
    prompt: string;
    setPrompt: (prompt: string) => void;
    onSubmit: (promptOverride?: string) => void;
    isLoading: boolean;
}

export const PromptControls: React.FC<PromptControlsProps> = ({ prompt, setPrompt, onSubmit, isLoading }) => {
    const [removeObjectPrompt, setRemoveObjectPrompt] = useState('');

    const examplePromptsMap: { [key: string]: string } = {
        "إزالة الخلفية": "Remove the background",
        "اجعل هذه الصورة تبدو كلقطة من فيلم قديم": "Make this photo look like a vintage film still",
        "أضف سماء غائمة درامية": "Add a dramatic, cloudy sky",
        "حولها إلى رسم كرتوني": "Turn this into a cartoon",
        "طبق تأثير توهج نيون على العنصر الرئيسي": "Apply a neon glow effect to the main subject",
        "غير الخلفية إلى شاطئ جميل عند غروب الشمس": "Change the background to a beautiful beach at sunset",
        "زيادة حدة التفاصيل وتحسين الألوان": "Sharpen the details and enhance the colors",
        "أضف كلب جولدن ريتريفر ودود إلى المشهد": "Add a friendly golden retriever to the scene",
    };

    const handleExampleClick = (arabicPrompt: string) => {
        const englishPrompt = examplePromptsMap[arabicPrompt] || arabicPrompt;
        setPrompt(englishPrompt);
    };
    
    return (
        <div className="flex flex-col space-y-4">
            <div>
                <h2 className="text-xl font-semibold text-gray-100 mb-3">٢. أدخل التعديلات</h2>
                <textarea
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="مثال: 'أضف تأثير الثلج' أو 'اجعل الألوان أكثر حيوية'"
                    className="w-full h-28 p-3 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300 resize-none"
                    disabled={isLoading}
                    aria-label="صف التعديل المطلوب"
                />
            </div>

            <div>
                <h3 className="text-sm font-medium text-gray-400 mb-2">أو جرب أحد الأمثلة:</h3>
                <div className="flex flex-wrap gap-2">
                    {EXAMPLE_PROMPTS.map((p) => (
                        <button
                            key={p}
                            onClick={() => handleExampleClick(p)}
                            disabled={isLoading}
                            className="px-3 py-1.5 text-sm bg-gray-600 text-gray-200 rounded-full hover:bg-gray-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                        >
                            {p}
                        </button>
                    ))}
                </div>
            </div>

            <div>
                <h3 className="text-sm font-medium text-gray-400 mb-2">أو قم بإزالة عنصر:</h3>
                <div className="flex items-center gap-2">
                    <input
                        type="text"
                        value={removeObjectPrompt}
                        onChange={(e) => setRemoveObjectPrompt(e.target.value)}
                        placeholder="مثال: 'الشخص الذي على اليسار'"
                        className="w-full p-3 bg-gray-700 border border-gray-600 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all duration-300"
                        disabled={isLoading}
                        aria-label="صف العنصر المراد إزالته"
                    />
                    <button
                        onClick={() => {
                           if (removeObjectPrompt.trim()) {
                               onSubmit(`Remove ${removeObjectPrompt.trim()}`);
                           }
                        }}
                        disabled={isLoading || !removeObjectPrompt.trim()}
                        className="flex-shrink-0 flex justify-center items-center gap-2 py-3 px-4 bg-gradient-to-r from-red-600 to-pink-500 text-white font-semibold rounded-lg hover:from-red-700 hover:to-pink-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-red-500"
                        aria-label="إزالة العنصر"
                    >
                         <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                           <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                         </svg>
                         <span>إزالة</span>
                    </button>
                </div>
            </div>


            <div className="flex flex-col sm:flex-row gap-3 pt-2">
                 <button
                    onClick={() => onSubmit(GALAXY_AI_PROMPT)}
                    disabled={isLoading}
                    className="w-full sm:w-auto flex-1 flex justify-center items-center gap-2 py-3 px-4 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-semibold rounded-lg hover:from-purple-700 hover:to-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-purple-500"
                    aria-label="تعديل باستخدام Galaxy AI"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                        <path fillRule="evenodd" d="M5 2a1 1 0 011 1v1h1a1 1 0 010 2H6v1a1 1 0 01-2 0V6H3a1 1 0 010-2h1V3a1 1 0 011-1zm0 10a1 1 0 011 1v1h1a1 1 0 110 2H6v1a1 1 0 11-2 0v-1H3a1 1 0 110-2h1v-1a1 1 0 011-1zM12 2a1 1 0 01.967.744L14.146 7.2 17.5 9.134a1 1 0 010 1.732l-3.354 1.935-1.18 4.455a1 1 0 01-1.933 0L9.854 12.8 6.5 10.866a1 1 0 010-1.732l3.354-1.935 1.18-4.455A1 1 0 0112 2z" clipRule="evenodd" />
                    </svg>
                    Galaxy AI
                </button>
                <button
                    onClick={() => onSubmit(ULTRA_ENHANCE_PROMPT)}
                    disabled={isLoading}
                    className="w-full sm:w-auto flex-1 flex justify-center items-center gap-2 py-3 px-4 bg-gradient-to-r from-amber-500 to-yellow-400 text-white font-semibold rounded-lg hover:from-amber-600 hover:to-yellow-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-amber-500"
                    aria-label="تحسين بجودة فائقة"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                    جودة فائقة
                </button>
                <button
                    onClick={() => onSubmit()}
                    disabled={isLoading || !prompt}
                    className="w-full sm:w-auto flex-1 flex justify-center items-center gap-2 py-3 px-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold rounded-lg hover:from-blue-600 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-blue-500"
                >
                    {isLoading ? (
                        <>
                            <svg className="animate-spin -mr-1 ml-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" aria-hidden="true">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            جارٍ التعديل...
                        </>
                    ) : (
                        <>
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                                <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
                            </svg>
                            تطبيق التعديل
                        </>
                    )}
                </button>
            </div>
        </div>
    );
};