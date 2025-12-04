import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const fetchRandomFact = async (category: string = 'Aleatório'): Promise<{ category: string; content: string; source: string }> => {
  try {
    const prompt = category === 'Aleatório' 
      ? 'Gere uma curiosidade aleatória interessante sobre Ciência, História, Animais ou Tecnologia.' 
      : `Gere uma curiosidade interessante especificamente sobre ${category}.`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `${prompt} Retorne APENAS um objeto JSON com os campos: "content" (o fato em si, máximo 2 frases), "category" (a categoria escolhida) e "source" (fonte fictícia ou real curta, ex: "Revista Superinteressante"). Responda sempre em Português do Brasil.`,
      config: {
        responseMimeType: 'application/json'
      }
    });

    const text = response.text;
    if (!text) throw new Error("Sem resposta");
    
    return JSON.parse(text);
  } catch (error) {
    console.error("Gemini API Error:", error);
    return {
      category: "Sistema",
      content: "Sabia que o cérebro humano processa imagens 60.000 vezes mais rápido que textos? (Modo Offline)",
      source: "Dados Locais"
    };
  }
};