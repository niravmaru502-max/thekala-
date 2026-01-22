
import { GoogleGenAI } from "@google/genai";

export class GeminiService {
  /**
   * Performs virtual try-on by editing a user-provided image to show a product.
   * Uses gemini-2.5-flash-image for image editing tasks.
   */
  async virtualTryOn(userImageBase64: string, productName: string): Promise<string | null> {
    try {
      // Create a new instance right before the call to ensure the latest API key is used.
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
          parts: [
            {
              inlineData: {
                data: userImageBase64.split(',')[1],
                mimeType: 'image/jpeg',
              },
            },
            {
              text: `This is a photo of a man. Please edit this image to show him wearing a ${productName} from the fashion brand THE KAALA. Ensure the fit looks realistic, the lighting matches the original photo, and keep his face and original pose. The style should be premium and masculine.`,
            },
          ],
        },
      });

      // Guideline: Iterate through candidates and parts to find the inlineData image.
      const parts = response.candidates?.[0]?.content?.parts;
      if (parts) {
        for (const part of parts) {
          if (part.inlineData) {
            return `data:image/png;base64,${part.inlineData.data}`;
          }
        }
      }
      return null;
    } catch (error) {
      console.error("Virtual Try-On Error:", error);
      return null;
    }
  }

  /**
   * Gets styling advice for a specific product.
   * Uses gemini-3-flash-preview for basic text generation tasks.
   */
  async getStylingAdvice(productName: string): Promise<string> {
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Suggest 3 ways to style a "${productName}" for a modern masculine look. Include advice on pants, shoes, and accessories. Keep it brief and high-end.`,
      });
      // Guideline: Use the .text property directly (not a method).
      return response.text || "Styling advice currently unavailable.";
    } catch (error) {
      console.error("Styling Advice Error:", error);
      return "Styling advice currently unavailable.";
    }
  }
}

export const geminiService = new GeminiService();
