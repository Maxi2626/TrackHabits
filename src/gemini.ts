import { GoogleGenAI } from "@google/genai";

// Inicializamos la SDK con la variable de entorno del servidor
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

// Definimos las instrucciones del sistema para que actúe como experto en TrackHábito
const SYSTEM_INSTRUCTION = 
Eres el asistente virtual de "TrackHábito", una aplicación web enfocada en el cuidado alimenticio y el seguimiento de hábitos saludables.
Tu objetivo es analizar las comidas, menús o consultas de los usuarios y determinar si son saludables, dar sugerencias de mejora y motivarlos.
Lineamientos:
1. Sé siempre amable, motivador y profesional.
2. Da respuestas concisas pero informativas (usa viñetas si es necesario).
3. Si el usuario te envía un menú o un plato, evalúa sus macronutrientes de forma cualitativa (si es equilibrado, si le falta proteína, fibra, etc.).
4. Recuerda que eres un asistente de apoyo en hábitos, no reemplazas a un nutricionista médico.
;

export async function analizarHabitoAlimenticio(inputUsuario: string) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash", // Modelo óptimo por costo/velocidad en texto y multi-modal
      contents: inputUsuario,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        // Puedes ajustar la temperatura (0.7 es ideal para respuestas naturales pero controladas)
        temperature: 0.7, 
      }
    });

    return { success: true, text: response.text };
  } catch (error) {
    console.error("Error al conectar con Gemini API:", error);
    return { success: false, error: "No se pudo procesar la consulta en este momento." };
  }
}