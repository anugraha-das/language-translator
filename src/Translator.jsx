import { useState } from 'react';

export default function Translator() {
  const [text, setText] = useState('');
  const [translatedText, setTranslatedText] = useState('');
  const [targetLanguage, setTargetLanguage] = useState('es'); // Default: Spanish
  const [loading, setLoading] = useState(false);

  const languages = [
    { code: 'es', name: 'Spanish 🇪🇸' },
    { code: 'fr', name: 'French 🇫🇷' },
    { code: 'de', name: 'German 🇩🇪' },
    { code: 'it', name: 'Italian 🇮🇹' },
    { code: 'hi', name: 'Hindi 🇮🇳' },
    { code: 'ja', name: 'Japanese 🇯🇵' }
  ];

  const handleTranslate = async () => {
    if (!text.trim()) return;
    setLoading(true);

    // 1. Build a strict GET URL with parameters appended directly
    const baseUrl = 'https://google-translate112.p.rapidapi.com/translate';
    const params = new URLSearchParams({
      text: text,                // Changed key from 'q' to 'text' based on screenshot
      target_lang: targetLanguage // Standard parameter match for GET translation endpoints
    });
    
    const url = `${baseUrl}?${params.toString()}`;

    const options = {
      method: 'GET', // Must be GET as shown on your active dashboard sidebar
      headers: {
        'x-rapidapi-key': 'b206d517f4mshaa1a983fc070177p1890ccjsn1bc843fe1fd1',
        'x-rapidapi-host': 'google-translate112.p.rapidapi.com'
      }
    };

    try {
      const response = await fetch(url, options);
      
      if (!response.ok) {
        throw new Error(`HTTP status ${response.status}`);
      }

      const result = await response.json();
      console.log('Success payload:', result);

      // 2. Parse the output text directly
      if (result && result.translated_text) {
        setTranslatedText(result.translated_text);
      } else if (result && result.data && result.data.translations) {
        setTranslatedText(result.data.translations[0].translatedText);
      } else {
        setTranslatedText(JSON.stringify(result));
      }
    } catch (error) {
      console.error('Translation Error:', error);
      setTranslatedText(`Error: ${error.message}. Please check your endpoints tab setup.`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[85vh] bg-slate-900 text-white p-4">
      <div className="bg-slate-800 p-8 rounded-2xl shadow-xl max-w-2xl w-full border border-slate-700">
        <h2 className="text-2xl font-bold text-center text-emerald-400 mb-6">
          Language Translator 
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div>
            <label className="block text-sm font-medium text-slate-400 mb-2">
              English Text:
            </label>
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Type something in English..."
              className="w-full h-36 p-4 bg-slate-950 border border-slate-800 rounded-xl outline-none focus:border-emerald-500 resize-none font-sans text-slate-100"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-400 mb-2">
              Translation:
            </label>
            <div className="w-full h-36 p-4 bg-slate-950 border border-slate-800 rounded-xl font-sans overflow-y-auto text-emerald-300">
              {loading ? (
                <span className="text-slate-500 italic">Translating...</span>
              ) : (
                translatedText || <span className="text-slate-600">Translation will show here...</span>
              )}
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 items-center justify-between border-t border-slate-700/50 pt-4">
          <div className="w-full sm:w-auto">
            <label className="block text-xs font-medium text-slate-400 mb-1.5">
              Target Language:
            </label>
            <select
              value={targetLanguage}
              onChange={(e) => setTargetLanguage(e.target.value)}
              className="w-full sm:w-auto bg-slate-700 text-white px-4 py-2.5 rounded-xl outline-none cursor-pointer border border-slate-600 font-medium focus:border-emerald-500"
            >
              {languages.map((lang) => (
                <option key={lang.code} value={lang.code}>
                  {lang.name}
                </option>
              ))}
            </select>
          </div>

          <button
            onClick={handleTranslate}
            disabled={loading}
            className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-500 disabled:bg-slate-700 text-white font-semibold py-3 px-8 rounded-xl transition-all shadow-lg shadow-emerald-600/20 active:scale-[0.98]"
          >
            {loading ? 'Processing...' : 'Translate Text'}
          </button>
        </div>
      </div>
    </div>
  );
}
