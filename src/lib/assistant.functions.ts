import { createServerFn } from "@tanstack/react-start";
import { GoogleGenAI, Content } from "@google/genai";

// Inicializamos la SDK con tu API Key del .env
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const SYSTEM_INSTRUCTION = `
Eres el asistente virtual de "TrackHabits", una aplicación web enfocada en el cuidado alimenticio y el seguimiento de hábitos saludables.
Tu objetivo es analizar las consultas de los usuarios y dar recomendaciones personalizadas según sus hábitos reales, comidas o consistencia.
Lineamientos:
1. Sé siempre amable, motivador y profesional.
2. Da respuestas claras e informativas (puedes usar formato Markdown como negritas o listas si es necesario).
3. Recuerda que eres un asistente de apoyo en hábitos, no reemplazas a un nutricionista ni a un médico.
`;

// Tipado para validar la estructura que viene de tu frontend
type MessageInput = {
  role: "user" | "assistant";
  content: string;
};

export const askAssistant = createServerFn({ method: "POST" })
  .validator((data: { messages: MessageInput[] }) => data)
  .handler(async ({ data }) => {
    try {
      // 1. Mapeamos el historial que viene de tu frontend al formato que exige la SDK de Gemini ('user' o 'model')
      const contents: Content[] = data.messages.map((msg) => ({
        role: msg.role === "assistant" ? "model" : "user",
        parts: [{ text: msg.content }],
      }));

      // 2. Extraemos el último mensaje del usuario para la petición principal
      const ultimoMensaje = contents.pop();
      if (!ultimoMensaje) throw new Error("No hay mensajes para procesar");

      // 3. Llamamos a Gemini enviando las instrucciones del sistema, el historial previo y la consulta actual
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: [...contents, ultimoMensaje],
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          temperature: 0.7,
        },
      });

      // 4. Retornamos la propiedad 'reply' tal cual la espera tu componente asistente.tsx
      return { reply: response.text ?? "No pude generar una respuesta." };
      
    } catch (error) {
      console.error("Error en el asistente de Gemini:", error);
      throw new Error("No se pudo obtener respuesta del asistente en este momento.");
    }
  });