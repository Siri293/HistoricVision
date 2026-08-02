export interface PredictionResponse {
  monument: string;
  confidence: number;
  country: string;
  state: string;
  city: string;
  architecture: string;
  dynasty: string;
  year_built: string;
  religion: string;
  unesco: boolean;
  history: string;
  facts: string[];
}