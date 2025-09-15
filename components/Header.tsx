import React from 'react';

export const Header: React.FC = () => (
  <header className="text-center">
    <h1 className="text-4xl sm:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500">
      محرر الصور بالذكاء الاصطناعي
    </h1>
    <p className="mt-2 text-lg text-gray-400">
      حوّل صورك بقوة الذكاء الاصطناعي التوليدي.
    </p>
  </header>
);