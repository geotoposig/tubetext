
import { GoogleGenAI, Type } from "@google/genai";
import { VideoSummary } from "./types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function summarizeYouTubeVideo(videoUrl: string): Promise<VideoSummary> {
  const response = await ai.models.generateContent({
    model: "gemini-3-pro-preview",
    contents: `قم بتحليل فيديو يوتيوب من الرابط التالي: ${videoUrl}.
               استخدم أداة البحث للوصول إلى محتوى الفيديو أو النصوص المرتبطة به.
               قدم ملخصاً وافياً باللغة العربية الفصحى يتضمن:
               1. عنوان معبر عن المحتوى.
               2. فقرة ملخصة شاملة.
               3. قائمة بالنقاط الرئيسية الهامة.
               4. الاستنتاج النهائي أو الرسالة الأساسية للفيديو.`,
    config: {
      tools: [{ googleSearch: {} }],
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          summary: { type: Type.STRING },
          keyPoints: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          },
          mainConclusion: { type: Type.STRING }
        },
        required: ["title", "summary", "keyPoints", "mainConclusion"]
      }
    }
  });

  const summaryData = JSON.parse(response.text.trim()) as VideoSummary;
  
  // Extract sources if available from grounding metadata
  if (response.candidates?.[0]?.groundingMetadata?.groundingChunks) {
    summaryData.sources = response.candidates[0].groundingMetadata.groundingChunks
      .filter(chunk => chunk.web)
      .map(chunk => ({
        title: chunk.web.title,
        uri: chunk.web.uri
      }));
  }

  return summaryData;
}
