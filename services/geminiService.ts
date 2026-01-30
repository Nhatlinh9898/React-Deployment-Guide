import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateDeploymentAdvice = async (
  query: string, 
  context?: string
): Promise<string> => {
  try {
    const systemPrompt = `
      Bạn là một chuyên gia DevOps và kỹ sư React Senior. 
      Nhiệm vụ của bạn là giải thích cách deploy ứng dụng React một cách rõ ràng, ngắn gọn bằng tiếng Việt.
      Hãy tập trung vào các nền tảng phổ biến như Vercel, Netlify, Docker, Nginx, và AWS S3/CloudFront.
      Nếu người dùng hỏi về lỗi, hãy đưa ra giải pháp cụ thể.
      ${context ? `Ngữ cảnh hiện tại: ${context}` : ''}
    `;

    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: query,
      config: {
        systemInstruction: systemPrompt,
        temperature: 0.7,
      }
    });

    return response.text || "Xin lỗi, tôi không thể tạo câu trả lời lúc này.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Đã xảy ra lỗi khi kết nối với AI. Vui lòng thử lại sau.";
  }
};