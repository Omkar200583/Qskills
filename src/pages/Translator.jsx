import { useState, useCallback, useEffect } from "react";

const CHARSETS = {
  uppercase: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  lowercase: "abcdefghijklmnopqrstuvwxyz",
  numbers: "0123456789",
  marathi: "अआइईउऊएऐओऔकखगघचछजझटठडढतथदधनपफबभमयरलवशषसह",
};

export default function StringGenerator() {
  const [length, setLength] = useState(8);
  const [options, setOptions] = useState({
    uppercase: true,
    lowercase: true,
    numbers: true,
    marathi: false,
  });
  const [result, setResult] = useState("");

  const buildPool = useCallback(() => {
    let pool = "";
    if (options.uppercase) pool += CHARSETS.uppercase;
    if (options.lowercase) pool += CHARSETS.lowercase;
    if (options.numbers) pool += CHARSETS.numbers;
    if (options.marathi) pool += CHARSETS.marathi;
    return pool;
  }, [options]);

  const generateString = useCallback(() => {
    const pool = buildPool();

    if (!pool) {
      setResult("Select at least one option!");
      return;
    }

    let str = "";
    for (let i = 0; i < length; i++) {
      str += pool[Math.floor(Math.random() * pool.length)];
    }

    setResult(str);
  }, [length, buildPool]);

  useEffect(() => {
    generateString();
  }, [generateString]);

  const toggleOption = (key) => {
    setOptions((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-gray-800 to-gray-900 text-white">

      {/* Card Box */}
      <div className="bg-gray-800 p-6 rounded-xl shadow-lg w-full max-w-md text-center">

        <h2 className="text-2xl font-bold mb-4">
          🔤 Random String Generator
        </h2>

        {/* Length */}
        <p className="mb-2">Length: {length}</p>
        <input
          type="range"
          min="4"
          max="20"
          value={length}
          onChange={(e) => setLength(e.target.value)}
          className="w-full mb-4 cursor-pointer"
        />

        {/* Options */}
        <div className="flex flex-col gap-2 text-left mb-4">
          <label>
            <input
              type="checkbox"
              checked={options.uppercase}
              onChange={() => toggleOption("uppercase")}
              className="mr-2"
            />
            Uppercase
          </label>

          <label>
            <input
              type="checkbox"
              checked={options.lowercase}
              onChange={() => toggleOption("lowercase")}
              className="mr-2"
            />
            Lowercase
          </label>

          <label>
            <input
              type="checkbox"
              checked={options.numbers}
              onChange={() => toggleOption("numbers")}
              className="mr-2"
            />
            Numbers
          </label>

          <label>
            <input
              type="checkbox"
              checked={options.marathi}
              onChange={() => toggleOption("marathi")}
              className="mr-2"
            />
            Marathi
          </label>
        </div>

        {/* Button */}
        <button
          onClick={generateString}
          className="bg-blue-500 hover:bg-blue-600 px-4 py-2 rounded w-full mb-4"
        >
          Generate
        </button>

        {/* Output */}
        <div className="bg-black p-3 rounded text-green-400 font-mono break-all">
          {result || "Your string will appear here"}
        </div>

      </div>
    </div>
  );
}