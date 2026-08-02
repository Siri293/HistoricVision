import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function RegisterForm() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirm: "",
  });

  function handleRegister(e: React.FormEvent) {
    e.preventDefault();

    alert("Account Created Successfully!");

    navigate("/");
  }

  return (
    <form
      onSubmit={handleRegister}
      className="space-y-4"
    >
      <input
        placeholder="Full Name"
        className="w-full px-4 py-3 rounded-xl border border-gray-300"
      />

      <input
        placeholder="Email Address"
        className="w-full px-4 py-3 rounded-xl border border-gray-300"
      />

      <input
        type="password"
        placeholder="Password"
        className="w-full px-4 py-3 rounded-xl border border-gray-300"
      />

      <input
        type="password"
        placeholder="Confirm Password"
        className="w-full px-4 py-3 rounded-xl border border-gray-300"
      />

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
        Create Account
      </button>
    </form>
  );
}