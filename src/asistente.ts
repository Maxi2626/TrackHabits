import { createServerFn } from "@tanstack/react-start";
import { analizarHabitoAlimenticio } from "../src/gemini";

// Esta función se ejecuta exclusivamente en el servidor de forma segura
export const enviarConsultaAsistente = createServerFn({ method: 'POST' })
  .validator((input: string) => input) // Valida que el input sea un string
  .handler(async ({ data: inputUsuario }) => {
    if (!inputUsuario || inputUsuario.trim() === "") {
      throw new Error("El mensaje no puede estar vacío");
    }

    const resultado = await analizarHabitoAlimenticio(inputUsuario);
    return resultado;
  });