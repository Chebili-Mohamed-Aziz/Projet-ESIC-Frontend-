import { useState } from "react";
import { useNavigate } from "react-router-dom";
import exampleImage from './assets/logo_2.png';

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();

    // 🔒 Vérification du compte admin
    if (email === "admin@gmail.com" && password === "admin") {
      localStorage.setItem("auth", "true");
      localStorage.setItem("role", "admin");
      navigate("/admin");
      return;
    }

    // 🔓 Vérification utilisateurs normaux
    if (email && password) {
      localStorage.setItem("auth", "true");
      localStorage.setItem("role", "user");
      navigate("/chat");
    } else {
      alert("Email et mot de passe requis");
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Section gauche - Formulaire de login */}
      <div className="flex-1 flex items-center justify-center bg-white px-8">
        <div className="w-full max-w-md">
          <div className="mb-8">
            <h1 className="mb-2 text-center font-bold text-2xl">LOGIN</h1>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="relative">
              <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                <svg width="20" height="20" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" fill="none">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                  <circle cx="12" cy="7" r="4"/>
                </svg>
              </div>
              <input
                type="email"
                placeholder="Username"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-gray-50 border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>

            <div className="relative">
              <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                <svg width="20" height="20" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" fill="none">
                  <rect width="18" height="11" x="3" y="11" rx="2" ry="2"/>
                  <path d="m7 11V7a5 5 0 0 1 10 0v4"/>
                </svg>
              </div>
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-gray-50 border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-purple-600 text-white py-3 rounded-lg hover:bg-purple-700 transition-colors text-center"
            >
              Login
            </button>
          </form>
        </div>
      </div>

      {/* Section droite - Logo ESIC */}
      <div className="flex-1 bg-purple-600 flex items-center justify-center">
        <div className="text-center">
          <img 
            src={exampleImage}
            alt="ESIC Logo"
            className="w-96 h-auto object-contain bg-white rounded-lg p-4"
          />
        </div>
      </div>
    </div>
  );
}
