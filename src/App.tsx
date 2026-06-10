/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AppScreen, ScriptInput, ScriptOutput } from './types';
import HomeScreen from './components/HomeScreen';
import InputScreen from './components/InputScreen';
import ResultScreen from './components/ResultScreen';
import GuideScreen from './components/GuideScreen';

export default function App() {
  const [screen, setScreen] = useState<AppScreen>('home');
  const [userInput, setUserInput] = useState<ScriptInput | null>(null);
  const [result, setResult] = useState<ScriptOutput | null>(null);

  const handleStart = () => setScreen('input');
  const handleShowGuide = () => setScreen('guide');
  const handleGoHome = () => setScreen('home');
  
  const handleGenerate = (input: ScriptInput, output: ScriptOutput) => {
    setUserInput(input);
    setResult(output);
    setScreen('result');
  };

  const handleEditInput = () => setScreen('input');

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      <AnimatePresence mode="wait">
        {screen === 'home' && (
          <motion.div
            key="home"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <HomeScreen onStart={handleStart} onShowGuide={handleShowGuide} />
          </motion.div>
        )}

        {screen === 'input' && (
          <motion.div
            key="input"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <InputScreen 
              onGenerate={handleGenerate} 
              onShowGuide={handleShowGuide} 
              onGoHome={handleGoHome}
              initialData={userInput}
            />
          </motion.div>
        )}

        {screen === 'result' && result && (
          <motion.div
            key="result"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <ResultScreen 
              result={result} 
              onRetry={handleEditInput} 
              onEdit={handleEditInput}
              onShowGuide={handleShowGuide}
              onGoHome={handleGoHome}
            />
          </motion.div>
        )}

        {screen === 'guide' && (
          <motion.div
            key="guide"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3 }}
          >
            <GuideScreen onClose={() => (result ? setScreen('result') : userInput ? setScreen('input') : setScreen('home'))} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
