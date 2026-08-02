import { ReactNode } from "react";

interface Props {
  title: string;
  description: string;
  icon: ReactNode;
  color: string;
}

export default function DashboardCard({
  title,
  description,
  icon,
  color,
}: Props) {
  return (
    <div
      className="
      bg-white
      rounded-3xl
      shadow-lg
      hover:shadow-2xl
      hover:-translate-y-2
      transition-all
      duration-300
      p-8
      cursor-pointer
      "
    >
      <div
        className={`
        w-16
        h-16
        rounded-2xl
        flex
        items-center
        justify-center
        text-white
        mb-6
        ${color}
        `}
      >
        {icon}
      </div>

      <h2 className="text-2xl font-bold">
        {title}
      </h2>

      <p className="text-gray-600 mt-3">
        {description}
      </p>
    </div>
  );
}