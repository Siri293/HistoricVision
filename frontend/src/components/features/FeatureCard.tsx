interface Props {
  title: string;
  description: string;
  icon: React.ReactNode;
}

export default function FeatureCard({
  title,
  description,
  icon,
}: Props) {
  return (
    <div
      className="
      bg-white
      rounded-3xl
      p-8
      shadow-lg
      hover:shadow-2xl
      transition
      hover:-translate-y-2
      "
    >
      <div className="text-blue-600 mb-4">
        {icon}
      </div>

      <h2 className="text-2xl font-bold mb-3">
        {title}
      </h2>

      <p className="text-gray-600">
        {description}
      </p>
    </div>
  );
}