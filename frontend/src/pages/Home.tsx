import { useState } from "react";

import Navbar from "../components/Navbar/Navbar";
import Hero from "../components/Hero/Hero";
import UploadCard from "../components/Upload/UploadCard";
import ChatPanel from "../components/Chat/ChatPanel";
import PredictionCard from "../components/Prediction/PredictionCard";
import MetadataCard from "../components/Metadata/MetadataCard";
import AIExplanation from "../components/AIExplanation/AIExplanation";
import NearbyPlaces from "../components/Nearby/NearbyPlaces";
import Planner from "../components/Planner/Planner";

import api from "../services/api";
import type { PredictionResponse } from "../types/prediction";

export default function Home() {
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [preview, setPreview] = useState("");
  const [loading, setLoading] = useState(false);
  const [prediction, setPrediction] =
    useState<PredictionResponse | null>(null);

  function handleImage(file: File) {
    setSelectedImage(file);
    setPreview(URL.createObjectURL(file));
  }

  async function predictImage() {
    if (!selectedImage) {
      alert("Please select an image first.");
      return;
    }

    const formData = new FormData();
    formData.append("file", selectedImage);

    setLoading(true);

    try {
      const response = await api.post(
        "/predict",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      console.log("========== BACKEND RESPONSE ==========");
      console.log(response.data);
      console.log("======================================");

      setPrediction(response.data as PredictionResponse);
    } catch (error: any) {
      console.error("========== AXIOS ERROR ==========");
      console.error(error);

      if (error.response) {
        console.log("Status:", error.response.status);
        console.log("Data:", error.response.data);
        alert(JSON.stringify(error.response.data, null, 2));
      } else {
        alert(error.message);
      }

      console.log("================================");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-stone-100">
      <Navbar />

      <Hero />

      <main className="max-w-7xl mx-auto px-6 pb-16 space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <UploadCard
            preview={preview}
            onImageSelect={handleImage}
            onPredict={predictImage}
            loading={loading}
          />

          <ChatPanel monument={prediction?.monument || ""} />
        </div>

        <PredictionCard prediction={prediction} />

        <MetadataCard prediction={prediction} />

        <AIExplanation prediction={prediction} />

        <NearbyPlaces prediction={prediction} />

        <Planner prediction={prediction} />
      </main>
    </div>
  );
}