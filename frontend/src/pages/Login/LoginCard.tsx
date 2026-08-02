import { useState } from "react";

import GlassCard from "../../components/common/GlassCard";

import LoginForm from "./LoginForm";
import RegisterForm from "./RegisterForm";
import AuthToggle from "./AuthToggle";

export default function LoginCard() {
  const [mode, setMode] = useState<"login" | "register">("login");

  return (
    <GlassCard>
      <h1 className="text-4xl font-bold text-center text-gray-900">
        HistoricVision AI
      </h1>

      <p className="text-center text-gray-500 mt-3 mb-8">
        Ancient Heritage × Artificial Intelligence
      </p>

      <AuthToggle
        mode={mode}
        setMode={setMode}
      />

      {mode === "login" ? (
        <LoginForm />
      ) : (
        <RegisterForm />
      )}
    </GlassCard>
  );
}