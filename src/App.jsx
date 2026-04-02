// import { useState } from "react";

// export default function App() {
//   const [inputText, setInputText] = useState("");
//   const [translated, setTranslated] = useState("");
//   const [targetLang, setTargetLang] = useState("hi");
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   const handleTranslate = async () => {
//     if (!inputText.trim()) return;

//     setLoading(true);
//     setError("");

//     try {
//       const res = await fetch(
//         "https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=" +
//           targetLang +
//           "&dt=t&q=" +
//           encodeURIComponent(inputText)
//       );

//       const data = await res.json();

//       const translatedText = data[0].map(item => item[0]).join("");

//       setTranslated(translatedText);
//     } catch (err) {
//       console.error(err);
//       setError("Translation failed ⚠️ Try again");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-6">
//       <h1 className="text-3xl font-bold mb-6">🌍 Text Translator</h1>

//       <textarea
//         className="w-full max-w-lg border p-3 rounded mb-4"
//         placeholder="Enter English text..."
//         onChange={(e) => setInputText(e.target.value)}
//       />

//       <select
//         className="border p-2 rounded mb-4"
//         onChange={(e) => setTargetLang(e.target.value)}
//       >
//         <option value="hi">Hindi</option>
//         <option value="fr">French</option>
//         <option value="es">Spanish</option>
//         <option value="de">German</option>
//         <option value="mr">Marathi</option>
//       </select>

//       <button
//         onClick={handleTranslate}
//         disabled={loading}
//         className="bg-blue-500 text-white px-6 py-2 rounded disabled:opacity-50"
//       >
//         {loading ? "Translating..." : "Translate"}
//       </button>

//       {error && <div className="mt-4 text-red-500">{error}</div>}

//       {translated && (
//         <div className="mt-6 bg-white p-4 rounded shadow w-full max-w-lg">
//           <p className="text-lg">{translated}</p>
//         </div>
//       )}
//     </div>
//   );
// }



// new featurs

// voice input, text-to-speech, language auto-detection, swap languages, translation history, dark mode


import { useState, useEffect } from "react";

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

  // 🌙 Dark mode toggle
  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  return (
    <div className={`${darkMode ? "bg-gray-900 text-white" : "bg-gradient-to-r from-blue-400 to-purple-500"} min-h-screen flex items-center justify-center p-4`}>
      <div className="bg-white dark:bg-gray-800 p-5 rounded-2xl shadow-xl w-full max-w-md">

        {/* Header */}
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-xl font-bold">🌍 Translator Pro</h1>
          <button onClick={toggleDarkMode}>🌙</button>
        </div>

        {/* Input */}
        <textarea
          className="w-full border p-2 rounded mb-3 text-black"
          placeholder="Enter text..."
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
        />

        {/* Controls */}
        <div className="flex gap-2 mb-3">
          <select
            className="border p-2 rounded w-1/2 text-black"
            value={sourceLang}
            onChange={(e) => setSourceLang(e.target.value)}
          >
            <option value="auto">Auto</option>
            <option value="en">English</option>
            <option value="hi">Hindi</option>
            <option value="mr">Marathi</option>
          </select>

          <button onClick={handleSwap}>🔁</button>

          <select
            className="border p-2 rounded w-1/2 text-black"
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
            className="flex-1 bg-blue-500 text-white py-2 rounded"
          >
            {loading ? "..." : "Translate"}
          </button>

          <button onClick={handleVoice}>🎤</button>
        </div>

        {/* Output */}
        {translated && (
          <div className="bg-gray-100 text-black p-3 rounded relative">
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
                <div key={index} className="border-b py-1">
                  <strong>{item.input}</strong> → {item.output}
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}