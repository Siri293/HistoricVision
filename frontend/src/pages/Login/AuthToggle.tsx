type Props = {
  mode: "login" | "register";
  setMode: (mode: "login" | "register") => void;
};

export default function AuthToggle({ mode, setMode }: Props) {
  return (
    <div className="flex bg-white/10 rounded-full p-1 mb-6">
      <button
        onClick={() => setMode("login")}
        className={`flex-1 py-3 rounded-full transition ${
          mode === "login"
            ? "bg-blue-600 text-white"
            : "text-white hover:bg-white/10"
        }`}
      >
        Sign In
      </button>

      <button
        onClick={() => setMode("register")}
        className={`flex-1 py-3 rounded-full transition ${
          mode === "register"
            ? "bg-blue-600 text-white"
            : "text-white hover:bg-white/10"
        }`}
      >
        Create Account
      </button>
    </div>
  );
}