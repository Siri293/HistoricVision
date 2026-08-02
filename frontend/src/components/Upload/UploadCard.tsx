import { useState } from "react";

import UploadButton from "./UploadButton";
import ImagePreview from "./ImagePreview";

import api from "../../services/api";

import PredictionResult from "../prediction/PredictionResult";

import type { PredictionResponse } from "../../types/prediction";

export default function UploadCard() {

  const [file, setFile] = useState<File | null>(null);

  const [preview, setPreview] = useState("");

  const [prediction, setPrediction] =
    useState<PredictionResponse | null>(null);

  async function analyzeImage() {

    if (!file) return;

    const formData = new FormData();

    formData.append("file", file);

    const response = await api.post(
      "/predict",
      formData,
      {
        headers: {
          "Content-Type":"multipart/form-data"
        }
      }
    );

    setPrediction(response.data);

  }

  function handleImage(file: File){

    setFile(file);

    setPreview(URL.createObjectURL(file));

  }

  return(

<div>

<ImagePreview image={preview}/>

<div className="mt-6">

<UploadButton onSelect={handleImage}/>

</div>

<button

onClick={analyzeImage}

className="w-full mt-6 bg-blue-600 text-white rounded-xl py-4"

>

Analyze Image

</button>

<PredictionResult prediction={prediction}/>

</div>

)

}