'use client'
import { useState, useRef, useEffect } from 'react';

export default function Piano() {
  const [activeKey, setActiveKey] = useState(null);
  const audioContextRef = useRef(null);

  // Initialize audio context once
  useEffect(() => {
    audioContextRef.current = new (window.AudioContext || window.webkitAudioContext)();
  }, []);

  // Note frequencies (starting from C4 - middle C)
  const noteFrequencies = {
    'C': 261.63,
    'C#': 277.18,
    'D': 293.66,
    'D#': 311.13,
    'E': 329.63,
    'F': 349.23,
    'F#': 369.99,
    'G': 392.00,
    'G#': 415.30,
    'A': 440.00,
    'A#': 466.16,
    'B': 493.88,
  };

  const playNote = (note) => {
  console.log('Playing note:', note);
  setActiveKey(note);

  const audioContext = audioContextRef.current;
  if (!audioContext) return;

  // Create multiple oscillators for richer sound (harmonics)
  const createOscillator = (freqMultiplier, gainValue) => {
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.frequency.value = noteFrequencies[note] * freqMultiplier;
    oscillator.type = 'sine'; // Warmer than sine
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    const now = audioContext.currentTime;
    
    // ADSR Envelope (Attack, Decay, Sustain, Release)
    gainNode.gain.setValueAtTime(0, now);
    gainNode.gain.linearRampToValueAtTime(gainValue, now + 0.02); // Attack
    gainNode.gain.linearRampToValueAtTime(gainValue * 0.7, now + 0.1); // Decay
    gainNode.gain.linearRampToValueAtTime(gainValue * 0.5, now + 0.3); // Sustain
    gainNode.gain.linearRampToValueAtTime(0, now + 0.8); // Release
    
    oscillator.start(now);
    oscillator.stop(now + 0.8);
    
    return oscillator;
  };

  // Create fundamental + harmonics (like a real piano string)
  createOscillator(1, 0.3);    // Fundamental frequency
  createOscillator(2, 0.15);   // First harmonic (octave up)
  createOscillator(3, 0.08);   // Second harmonic
  createOscillator(4, 0.04);   // Third harmonic

  setTimeout(() => setActiveKey(null), 200);
};

  const keys = [
    { note: 'C', type: 'white', hasBlack: true },
    { note: 'D', type: 'white', hasBlack: true },
    { note: 'E', type: 'white', hasBlack: false },
    { note: 'F', type: 'white', hasBlack: true },
    { note: 'G', type: 'white', hasBlack: true },
    { note: 'A', type: 'white', hasBlack: true },
    { note: 'B', type: 'white', hasBlack: false },
  ];

  return (
    <div className="max-w-4xl mx-auto mt-8">
      <h2 className="text-2xl font-bold text-center mb-4">Piano Keyboard</h2>
      
      <div className="bg-gray-800 p-8 rounded-lg inline-block">
        <div className="relative flex">
          {keys.map((key) => (
            <div key={key.note} className="relative">
              {/* White key */}
              <button
                onClick={() => playNote(key.note)}
                className={`
                  w-16 h-64 bg-white rounded-b-lg border-2 border-gray-400
                  hover:bg-gray-100 transition relative z-0
                  ${activeKey === key.note ? 'bg-blue-300 scale-95' : ''}
                `}
              >
                <span className="absolute bottom-4 left-0 right-0 text-black font-bold text-sm">
                  {key.note}
                </span>
              </button>

              {/* Black key */}
              {key.hasBlack && (
                <button
                  onClick={() => playNote(key.note + '#')}
                  className={`
                    absolute top-0 -right-5 w-10 h-40 
                    bg-black rounded-b-lg border-2 border-gray-600
                    hover:bg-gray-700 transition z-10
                    ${activeKey === key.note + '#' ? 'bg-blue-600 scale-95' : ''}
                  `}
                >
                  <span className="absolute bottom-4 left-0 right-0 text-white font-bold text-xs">
                    {key.note}#
                  </span>
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Debug display */}
      {activeKey && (
        <p className="text-center mt-4 text-green-400 text-xl">
          🎵 Now playing: <strong>{activeKey}</strong> ({noteFrequencies[activeKey].toFixed(2)} Hz)
        </p>
      )}
    </div>
  );
}