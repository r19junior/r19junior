import type { APIRoute } from 'astro';
import { PERSONAL_INFO } from '../../data/portfolio';

export const GET: APIRoute = async () => {
  return new Response(JSON.stringify({
    status: "OK",
    endpoint: "/api/contact",
    author: PERSONAL_INFO.fullName,
    methods: ["POST"]
  }), { status: 200, headers: { "Content-Type": "application/json" } });
};

export const POST: APIRoute = async ({ request }) => {
  try {
    const data = await request.json();
    const { name, email, message } = data;

    if (!name || !email || !message) {
      return new Response(JSON.stringify({
        success: false,
        error: "Por favor completa todos los campos requeridos."
      }), {
        status: 400,
        headers: { "Content-Type": "application/json" }
      });
    }

    // Simulación de procesamiento de mensaje al servidor
    await new Promise((resolve) => setTimeout(resolve, 450));

    return new Response(JSON.stringify({
      success: true,
      message: `¡Gracias por tu mensaje, ${name}! Tu solicitud ha sido procesada correctamente en el servidor de ${PERSONAL_INFO.fullName}.`
    }), {
      status: 200,
      headers: { "Content-Type": "application/json" }
    });
  } catch (error) {
    return new Response(JSON.stringify({
      success: false,
      error: "Error procesando la solicitud en el servidor."
    }), {
      status: 500,
      headers: { "Content-Type": "application/json" }
    });
  }
};
