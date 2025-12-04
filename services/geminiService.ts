import { GoogleGenAI } from "@google/genai";
import { Asset, AIAnalysisResult } from "../types";

// Initialize Gemini Client
// Note: In a real production app, ensure calls are proxied through a backend to protect the key.
// For this frontend demo, we assume the key is available in environment.
const apiKey = process.env.API_KEY || ''; 
let ai: GoogleGenAI | null = null;

if (apiKey) {
  ai = new GoogleGenAI({ apiKey });
}

export const analyzeAssetWithGemini = async (asset: Asset): Promise<AIAnalysisResult> => {
  if (!ai) {
    // Graceful fallback if no API key is provided in this demo environment
    return new Promise(resolve => {
      setTimeout(() => {
        resolve({
          summary: `Demo Mode: Unable to connect to Gemini API (Missing Key). 
          
          In a live environment, Gemini would analyze ${asset.name} (${asset.symbol}) using real-time market data, recent news, and technical indicators to provide a comprehensive summary.`,
          technicalOutlook: "Neutral (Demo)",
          riskAssessment: "Moderate (Demo)",
          priceForecast: "Unavailable",
          loading: false
        });
      }, 1500);
    });
  }

  try {
    const prompt = `
      You are a senior financial analyst. Analyze the following asset for an investment website:
      Asset Name: ${asset.name}
      Symbol: ${asset.symbol}
      Type: ${asset.type}
      Current Price: ${asset.price}
      
      Please provide a structured response with:
      1. A concise executive summary of the asset's current standing (max 3 sentences).
      2. A technical outlook based on typical patterns for this sector (Bullish/Bearish/Neutral).
      3. A risk assessment explaining key volatility factors (Low/Medium/High).
      4. A 12-month general qualitative price forecast (e.g., "Potential upside due to X").

      Keep the tone professional, objective, and data-driven.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    const text = response.text || "Analysis unavailable.";
    
    // Simple parsing for the demo (in production, we'd use Structured Output/JSON mode)
    // We will just return the full text in summary for now to be safe, or split if predictable.
    return {
      summary: text,
      technicalOutlook: "AI Generated",
      riskAssessment: "AI Calculated",
      priceForecast: "See Summary",
      loading: false
    };

  } catch (error) {
    console.error("Gemini API Error:", error);
    return {
      summary: "Failed to generate analysis. Please try again later.",
      technicalOutlook: "Error",
      riskAssessment: "Error",
      priceForecast: "Error",
      loading: false,
      error: "API Connection Failed"
    };
  }
};

export const getGeneralMarketInsights = async (): Promise<string> => {
  if (!ai) return "Demo Mode: Add API_KEY to see live AI market insights.";
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: "Give me a 3-bullet point summary of the current global market sentiment (US & India) for a financial dashboard. Focus on major indices and commodities.",
    });
    return response.text || "No insights available.";
  } catch (e) {
    return "Market insights currently unavailable.";
  }
};