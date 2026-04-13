import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <div className="bg-black text-white p-4 flex gap-6">
      <Link to="/">Home</Link>
      <Link to="/translator">Translator</Link>
      <Link to="/generator">Random Generator</Link>
    </div>
  );
}