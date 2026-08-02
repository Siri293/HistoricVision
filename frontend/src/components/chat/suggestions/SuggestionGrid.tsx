import SuggestionChip from "./SuggestionChip";

const questions = [
  "Who built Charminar?",
  "Nearby UNESCO Sites",
  "Plan Agra Trip",
  "Explain Mughal Architecture",
];

export default function SuggestionGrid() {
  return (
    <div className="flex flex-wrap gap-4 mt-8">
      {questions.map((item) => (
        <SuggestionChip
          key={item}
          title={item}
        />
      ))}
    </div>
  );
}