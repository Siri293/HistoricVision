interface SectionCardProps {
  title: string;
  children?: React.ReactNode;
}

export default function SectionCard({
  title,
  children,
}: SectionCardProps) {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-200">
      <h2 className="text-2xl font-bold text-blue-900 mb-4">
        {title}
      </h2>

      {children}
    </div>
  );
}