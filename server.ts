import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Gemini API setup
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

app.post("/api/generate-script", async (req, res) => {
  try {
    const { topic, length, tone, extraRequests } = req.body;

    if (!topic) {
      return res.status(400).json({ error: "주제를 입력해주세요." });
    }

    const lengthText = {
      shorts: "1분 이내의 짧은 쇼츠 영상",
      medium: "3~5분 정도의 일반 영상",
      long: "10분 이상의 긴 설명형 영상",
    }[length as 'shorts' | 'medium' | 'long'];

    const toneText = {
      friendly: "친근하고 상냥한 유튜버 스타일",
      professional: "전문적 지식을 전달하는 강의 스타일",
      funny: "재미있고 에너지가 넘치는 예능 스타일",
    }[tone as 'friendly' | 'professional' | 'funny'];

    const prompt = `
      당신은 전문 유튜브 대본 작가입니다. 다음 조건에 맞춰 유튜브 대본을 한국어로 작성해주세요.
      
      - 주제: ${topic}
      - 영상 길이: ${lengthText}
      - 말투: ${toneText}
      ${extraRequests ? `- 추가 요청사항: ${extraRequests}` : ""}
      
      응답은 반드시 아래의 JSON 형식을 지켜주세요:
      {
        "title": "추천 제목",
        "opening": "오프닝 대본 (유도 멘트 포함)",
        "body": "본문 대본 (핵심 내용 전개)",
        "closing": "마무리 멘트 (구독/좋아요 유도)",
        "fullText": "전체 대본 (위의 내용을 모두 합쳐 자연스럽게 구성한 전체 텍스트)"
      }
      
      주의: JSON 형식 이외의 다른 텍스트는 포함하지 마세요.
    `;

    const result = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json"
      }
    });
    
    const text = result.text;
    if (!text) throw new Error("No response text from Gemini");

    const scriptData = JSON.parse(text);
    res.json(scriptData);
  } catch (error) {
    console.error("Error generating script:", error);
    res.status(500).json({ error: "대본을 생성하는 중 오류가 발생했습니다. 다시 시도해주세요." });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
