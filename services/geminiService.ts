
import { GoogleGenAI, Modality } from "@google/genai";
import type { EditedImageResult } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable is not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function editImage(
  base64ImageData: string,
  mimeType: string,
  prompt: string
): Promise<EditedImageResult> {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image-preview',
      contents: {
        parts: [
          {
            inlineData: {
              data: base64ImageData,
              mimeType: mimeType,
            },
          },
          {
            text: prompt,
          },
        ],
      },
      config: {
        responseModalities: [Modality.IMAGE, Modality.TEXT],
      },
    });
    
    let editedImage: string | null = null;
    let text: string | null = null;

    if (response.candidates && response.candidates.length > 0) {
        for (const part of response.candidates[0].content.parts) {
            if (part.text) {
                text = part.text;
            } else if (part.inlineData) {
                const base64ImageBytes: string = part.inlineData.data;
                const imageMimeType: string = part.inlineData.mimeType;
                editedImage = `data:${imageMimeType};base64,${base64ImageBytes}`;
            }
        }
    }
    
    if (!editedImage) {
        throw new Error("لم يقم الذكاء الاصطناعي بإرجاع صورة معدلة. قد لا يكون قد فهم الطلب.");
    }

    return { editedImage, text };

  } catch (error) {
    console.error('Error calling Gemini API:', error);
    if (error instanceof Error) {
        throw new Error(`خطأ في واجهة برمجة تطبيقات Gemini: ${error.message}`);
    }
    throw new Error('حدث خطأ غير معروف أثناء الاتصال بواجهة برمجة تطبيقات Gemini.');
  }
}