import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center 
    bg-gradient-to-r from-blue-500 to-purple-600 text-white">

      {/* Title Animation */}
      <h1 className="text-4xl font-bold mb-8 
      animate-[fadeIn_1s_ease-in-out]">
        🚀 My Projects
      </h1>

      {/* Buttons Container */}
      <div className="flex flex-col gap-4 
      animate-[fadeUp_1s_ease-in-out]">

        <Link
          to="/translator"
          className="bg-white text-black px-6 py-3 rounded-lg text-lg text-center
          transition transform duration-300 hover:scale-110 hover:shadow-lg"
        >
          🌍 Translator App
        </Link>

        <Link
          to="/generator"
          className="bg-white text-black px-6 py-3 rounded-lg text-lg text-center
          transition transform duration-300 hover:scale-110 hover:shadow-lg"
        >
          🎲 Random Generator
        </Link>

      </div>
    </div>
  );
}