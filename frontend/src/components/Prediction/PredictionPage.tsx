import UploadBox from "./upload/UploadBox";
import ImagePreview from "./upload/ImagePreview";
import PredictionCard from "./result/PredictionCard";
import AIExplanation from "./explanation/AIExplanation";

export default function PredictionPage() {
  return (
    <section className="max-w-7xl mx-auto py-20">

      <h1 className="text-5xl font-bold mb-10">
        AI Monument Recognition
      </h1>

      <UploadBox />

      <ImagePreview />

      <PredictionCard />

      <AIExplanation />

    </section>
  );
}