import { useState, useCallback, useEffect } from 'react';

export default function StringGenerator() {
  const [length, setLength] = useState(12);
  const [generatedString, setGeneratedString] = useState('');
  const [copied, setCopied] = useState(false);

  const generateRandomString = useCallback(() => {
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()';
    let result = '';
    
    for (let i = 0; i < length; i++) {
      const randomIndex = Math.floor(Math.random() * characters.length);
      result += characters.charAt(randomIndex);
    }
    
    setGeneratedString(result);
    setCopied(false);
  }, [length]);

  useEffect(() => {
    generateRandomString();
  }, [generateRandomString]);

  const copyToClipboard = () => {
    window.navigator.clipboard.writeText(generatedString);
    setCopied(true);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-slate-900 text-white p-4">
      <div className="bg-slate-800 p-8 rounded-2xl shadow-xl max-w-md w-full border border-slate-700">
        <h2 className="text-2xl font-bold text-center text-indigo-400 mb-6">
          Random String Generator 🎲
        </h2>

        {/* Display Output Box */}
        <div className="flex items-center bg-slate-950 p-4 rounded-xl mb-6 border border-slate-900 gap-2">
          <input
            type="text"
            value={generatedString}
            className="bg-transparent text-lg font-mono w-full text-indigo-200 outline-none"
            readOnly
          />
          <button
            onClick={copyToClipboard}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              copied ? 'bg-emerald-600 text-white' : 'bg-slate-700 hover:bg-slate-600 text-slate-200'
            }`}
          >
            {copied ? 'Copied!' : 'Copy'}
          </button>
        </div>

        {/* Control Sliders */}
        <div className="mb-6">
          <div className="flex justify-between font-medium mb-2">
            <label className="text-slate-400">String Length:</label>
            <span className="text-indigo-400 font-bold">{length}</span>
          </div>
          <input
            type="range"
            min={6}
            max={30}
            value={length}
            onChange={(e) => setLength(Number(e.target.value))}
            className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-indigo-500"
          />
        </div>

        {/* Action Button */}
        <button
          onClick={generateRandomString}
          className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-3 px-4 rounded-xl transition-all shadow-lg shadow-indigo-600/30"
        >
          Generate New String
        </button>
      </div>
    </div>
  );
}