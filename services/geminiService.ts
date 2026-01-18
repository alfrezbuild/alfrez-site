
import { GoogleGenAI, Type } from "@google/genai";
import { KeywordResult, MetaResult, TitleIdea } from '../types';

// Strict initialization as per guidelines
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getKeywordSuggestions = async (seed: string): Promise<KeywordResult[]> => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Perform expert keyword research for "${seed}" to optimize for Google ranking. Provide a list of 5 high-potential keywords with intent, difficulty (1-100), volume trend, and 3 related terms.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            keyword: { type: Type.STRING },
            intent: { type: Type.STRING },
            difficulty: { type: Type.NUMBER },
            volumeTrend: { type: Type.STRING },
            relatedTerms: { type: Type.ARRAY, items: { type: Type.STRING } },
          },
          required: ["keyword", "intent", "difficulty", "volumeTrend", "relatedTerms"]
        }
      }
    }
  });
  return JSON.parse(response.text || '[]');
};

export const generateMetaTags = async (topic: string): Promise<MetaResult> => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Generate high-ranking SEO meta tags for a page about "${topic}". Must include primary keywords and compelling CTR-optimized descriptions.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          description: { type: Type.STRING },
          keywords: { type: Type.ARRAY, items: { type: Type.STRING } },
          ogTitle: { type: Type.STRING },
          ogDescription: { type: Type.STRING },
        },
        required: ["title", "description", "keywords", "ogTitle", "ogDescription"]
      }
    }
  });
  return JSON.parse(response.text || '{}');
};

export const generateCatchyTitles = async (topic: string): Promise<TitleIdea[]> => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Generate 5 viral, click-worthy article titles for "${topic}" that maximize click-through rates.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            type: { type: Type.STRING },
            score: { type: Type.NUMBER },
          },
          required: ["title", "type", "score"]
        }
      }
    }
  });
  return JSON.parse(response.text || '[]');
};
