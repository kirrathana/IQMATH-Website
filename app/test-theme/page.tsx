"use client";

import { useTheme } from '@/app/contexts/ThemeContext';

export default function TestThemePage() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen bg-[#0b0b0c] dark:bg-[#0b0b0c] light:bg-gray-50 text-white dark:text-white light:text-gray-900 transition-colors duration-300">
      <div className="max-w-4xl mx-auto px-6 py-20">
        <h1 className="text-4xl font-bold mb-8">Theme Test Page</h1>
        
        <div className="space-y-6">
          <div className="p-6 bg-white/5 dark:bg-white/5 light:bg-gray-200 rounded-lg border border-white/10 dark:border-white/10 light:border-gray-300">
            <h2 className="text-2xl font-semibold mb-4">Current Theme: {theme}</h2>
            <button
              onClick={toggleTheme}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              Toggle Theme
            </button>
          </div>

          <div className="p-6 bg-white/5 dark:bg-white/5 light:bg-gray-200 rounded-lg border border-white/10 dark:border-white/10 light:border-gray-300">
            <h3 className="text-xl font-semibold mb-3">Theme Colors Test</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-blue-600 dark:bg-blue-600 light:bg-blue-500 text-white rounded">
                Blue Color
              </div>
              <div className="p-4 bg-gray-700 dark:bg-gray-700 light:bg-gray-300 text-white dark:text-white light:text-gray-900 rounded">
                Gray Color
              </div>
            </div>
          </div>

          <div className="p-6 bg-white/5 dark:bg-white/5 light:bg-gray-200 rounded-lg border border-white/10 dark:border-white/10 light:border-gray-300">
            <h3 className="text-xl font-semibold mb-3">Text Colors Test</h3>
            <p className="text-gray-400 dark:text-gray-400 light:text-gray-600 mb-2">
              This is gray text that should change between themes
            </p>
            <p className="text-white dark:text-white light:text-gray-900">
              This is main text that should change between themes
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
