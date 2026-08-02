import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
};

export default function GlassCard({ children }: Props) {
  return (
    <div className="w-full max-w-md bg-white rounded-3xl shadow-xl p-10 border border-gray-200">
      {children}
    </div>
  );
}