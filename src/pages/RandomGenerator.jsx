
import { useState } from "react";

export default function App() {
  const [inputText, setInputText] = useState("");
  const [translated, setTranslated] = useState("");
  const [targetLang, setTargetLang] = useState("hi");
  const [sourceLang, setSourceLang] = useState("auto");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [darkMode, setDarkMode] = useState(false);
  const [history, setHistory] = useState([]);

  // 🌍 Translate + Auto detect
  const handleTranslate = async () => {
    if (!inputText.trim()) return;

    setLoading(true);
    setError("");

    try {
      const res = await fetch(
        `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${sourceLang}&tl=${targetLang}&dt=t&q=${encodeURIComponent(
          inputText
        )}`
      );

      const data = await res.json();
      const translatedText = data[0].map((item) => item[0]).join("");

      setTranslated(translatedText);

      // 💾 Save history
      const newEntry = {
        input: inputText,
        output: translatedText,
      };
      setHistory([newEntry, ...history]);
    } catch (err) {
      setError("Translation failed ⚠️");
    } finally {
      setLoading(false);
    }
  };

  // 🔁 Swap
  const handleSwap = () => {
    setSourceLang(targetLang);
    setTargetLang(sourceLang);
    setInputText(translated);
    setTranslated(inputText);
  };

  // 📋 Copy
  const handleCopy = () => {
    navigator.clipboard.writeText(translated);
  };

  // 🎤 Voice input
  const handleVoice = () => {
    const recognition = new window.webkitSpeechRecognition();
    recognition.lang = "en-IN";
    recognition.start();

    recognition.onresult = (event) => {
      setInputText(event.results[0][0].transcript);
    };
  };

  // 🔊 Text-to-speech
  const handleSpeak = () => {
    const speech = new SpeechSynthesisUtterance(translated);
    speech.lang = targetLang;
    window.speechSynthesis.speak(speech);
  };

//   🌙 Dark mode toggle
  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  return (
    <div className={`${darkMode ? "dark" : ""}`}>
      <div className="min-h-screen flex items-center justify-center bg-white dark:bg-black p-4 transition-all">
  
        <div className="bg-gray-100 dark:bg-gray-900 text-black dark:text-white p-6 rounded-2xl shadow-xl w-full max-w-md">
  
          {/* Header */}
          <div className="flex justify-between items-center mb-4">
            <h1 className="text-xl font-bold">🌍 Translator Pro</h1>
            <button
              onClick={toggleDarkMode}
              className="border px-3 py-1 rounded"
            >
              {darkMode ? "☀️" : "🌙"}
            </button>
          </div>
  
          {/* Input */}
          <textarea
            className="w-full border border-gray-400 dark:border-gray-700 bg-white dark:bg-black text-black dark:text-white p-2 rounded mb-3"
            placeholder="Enter text..."
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
          />
  
          {/* Controls */}
          <div className="flex gap-2 mb-3">
            <select
              className="border border-gray-400 dark:border-gray-700 bg-white dark:bg-black text-black dark:text-white p-2 rounded w-1/2"
              value={sourceLang}
              onChange={(e) => setSourceLang(e.target.value)}
            >
              <option value="auto">Auto</option>
              <option value="en">English</option>
              <option value="hi">Hindi</option>
              <option value="mr">Marathi</option>
            </select>
  
            <button
              onClick={handleSwap}
              className="border px-3 rounded"
            >
              🔁
            </button>
  
            <select
              className="border border-gray-400 dark:border-gray-700 bg-white dark:bg-black text-black dark:text-white p-2 rounded w-1/2"
              value={targetLang}
              onChange={(e) => setTargetLang(e.target.value)}
            >
              <option value="hi">Hindi</option>
              <option value="en">English</option>
              <option value="mr">Marathi</option>
              <option value="fr">French</option>
            </select>
          </div>
  
          {/* Buttons */}
          <div className="flex gap-2 mb-3">
            <button
              onClick={handleTranslate}
              className="flex-1 bg-black text-white dark:bg-white dark:text-black py-2 rounded"
            >
              {loading ? "..." : "Translate"}
            </button>
  
            <button
              onClick={handleVoice}
              className="border px-3 rounded"
            >
              🎤
            </button>
          </div>
  
          {/* Output */}
          {translated && (
            <div className="bg-white dark:bg-black border border-gray-300 dark:border-gray-700 p-3 rounded relative">
              <p>{translated}</p>
  
              <div className="absolute top-2 right-2 flex gap-2">
                <button onClick={handleCopy}>📋</button>
                <button onClick={handleSpeak}>🔊</button>
              </div>
            </div>
          )}
  
          {/* Error */}
          {error && <p className="text-red-500">{error}</p>}
  
          {/* History */}
          {history.length > 0 && (
            <div className="mt-4">
              <h2 className="font-semibold mb-2">History</h2>
              <div className="max-h-32 overflow-y-auto text-sm">
                {history.map((item, index) => (
                  <div key={index} className="border-b border-gray-300 dark:border-gray-700 py-1">
                    <strong>{item.input}</strong> → {item.output}
                  </div>
                ))}
              </div>
            </div>
          )}
  
        </div>
      </div>
    </div>
  );
}