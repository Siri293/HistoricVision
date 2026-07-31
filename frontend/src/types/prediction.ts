export interface Source {
  title: string;
  score: number;
}

export interface PredictionResponse {
  monument: string;
  confidence: number;

  metadata: any;

  ai_response: string;

  sources: Source[];

  nearby_places: string[];

  top_predictions: {
    monument: string;
    confidence: number;
  }[];
}