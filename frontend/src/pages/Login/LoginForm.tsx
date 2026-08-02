import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function LoginForm() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");

  function handleLogin(e: React.FormEvent) {
    e.preventDefault();

    console.log(email, password);

    navigate("/home");
  }

  return (
    <form
      onSubmit={handleLogin}
      className="space-y-5"
    >
      <input
        type="email"
        placeholder="Email Address"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="
          w-full
          px-4
          py-3
          rounded-xl
          border
          border-gray-300
          focus:outline-none
          focus:ring-2
          focus:ring-blue-600
        "
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="
          w-full
          px-4
          py-3
          rounded-xl
          border
          border-gray-300
          focus:outline-none
          focus:ring-2
          focus:ring-blue-600
        "
      />

      <div className="flex justify-between text-sm text-gray-600">
        <label className="flex items-center gap-2">
          <input type="checkbox" />

          Remember Me
        </label>

        <button type="button">
          Forgot Password?
        </button>
      </div>

      <button
        type="submit"
        className="
          w-full
          py-3
          rounded-xl
          bg-blue-600
          text-white
          font-semibold
          hover:bg-blue-700
          transition
        "
      >
        Sign In
      </button>

      <div className="text-center text-gray-400">
        OR
      </div>

      <button
        type="button"
        onClick={() => navigate("/home")}
        className="
          w-full
          py-3
          rounded-xl
          border
          border-blue-600
          text-blue-600
          hover:bg-blue-50
          transition
        "
      >
        Continue as Guest
      </button>
    </form>
  );
}