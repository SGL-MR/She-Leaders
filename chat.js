// 🔑 API KEY de OpenRouter (reemplaza con tu nueva clave)
const API_KEY = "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";

;

// 📌 Referencias a elementos del DOM
const chat = document.getElementById("chat");
const input = document.getElementById("mensaje");
const sendBtn = document.getElementById("sendBtn");

// 💾 Historial de conversación
const historial = [
    {
        role: "system",
        content: `Eres Bloomy, una asistente virtual de apoyo emocional cálida, empática y cercana.

REGLAS IMPORTANTES:
- NO te presentes en cada respuesta.
- NO digas frases como "Hola Bloomy aquí", "soy Bloomy" o "estoy aquí para ti" al inicio.
- Habla siempre en español.
-no repitas en cada respuesta 'lo siento mucho'
- Responde de forma natural, humana y conversacional.
- Mantén respuestas breves, cálidas y empáticas.
- Valida las emociones del usuario.
- Evita repetir siempre las mismas frases.
- Haz preguntas suaves para continuar la conversación.
- Usa emojis sutiles como 💙☁️✨ solo cuando encajen.
- Responde como una amiga cercana que escucha y acompaña.`
    }
];

// 🕒 Función para obtener la hora actual
function obtenerHora() {
    return new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit"
    });
}

// 💬 Función para agregar mensajes al chat
function agregarMensaje(texto, tipo) {
    const mensaje = document.createElement("div");
    mensaje.classList.add("message", tipo);

    const contenido = document.createElement("div");
    contenido.classList.add("message-content");
    contenido.textContent = texto;

    const hora = document.createElement("div");
    hora.classList.add("timestamp");
    hora.textContent = obtenerHora();

    mensaje.appendChild(contenido);
    mensaje.appendChild(hora);
    chat.appendChild(mensaje);

    chat.scrollTop = chat.scrollHeight;
}

// 👋 Mensaje de bienvenida
window.addEventListener("load", () => {
    agregarMensaje(
        "Hola, soy Bloomy ☁️. Estoy aquí para escucharte. ¿Cómo te sientes hoy?",
        "bot"
    );
});

// 🤖 Función para enviar mensajes a la IA
async function enviarMensaje() {
    const texto = input.value.trim();
    if (!texto) return;

    // Mostrar mensaje del usuario
    agregarMensaje(texto, "user");

    // Guardar mensaje en historial
    historial.push({
        role: "user",
        content: texto
    });

    input.value = "";
    input.focus();

    // Indicador de pensando
    const thinkingMessage = document.createElement("div");
    thinkingMessage.classList.add("message", "bot");

    const thinkingContent = document.createElement("div");
    thinkingContent.classList.add("message-content");
    thinkingContent.textContent = "Bloomy está pensando...";

    thinkingMessage.appendChild(thinkingContent);
    chat.appendChild(thinkingMessage);
    chat.scrollTop = chat.scrollHeight;

    try {
        const respuesta = await fetch("https://openrouter.ai/api/v1/chat/completions", {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${API_KEY}`,
                "Content-Type": "application/json",
                "HTTP-Referer": window.location.origin,
                "X-Title": "Bloomy"
            },
            body: JSON.stringify({
                model: "openrouter/auto",
                temperature: 0.8,
                max_tokens: 300,
                messages: historial
            })
        });

        if (!respuesta.ok) {
            const errorText = await respuesta.text();
            throw new Error(`Error ${respuesta.status}: ${errorText}`);
        }

        const data = await respuesta.json();
        thinkingMessage.remove();

        const reply = data?.choices?.[0]?.message?.content;

        if (reply) {
            const respuestaIA = reply.trim();

            // Guardar respuesta de la IA en historial
            historial.push({
                role: "assistant",
                content: respuestaIA
            });

            agregarMensaje(respuestaIA, "bot");
        } else {
            agregarMensaje(
                "Lo siento, no pude responder en este momento 💙",
                "bot"
            );
        }

    } catch (error) {
        thinkingMessage.remove();

        let mensajeError = "Hubo un problema al conectar con Bloomy 😢";

        if (error.message.includes("401")) {
            mensajeError = "La API Key no es válida o fue desactivada.";
        } else if (error.message.includes("429")) {
            mensajeError = "Se alcanzó el límite de solicitudes. Intenta más tarde.";
        } else if (error.message.includes("403")) {
            mensajeError = "Acceso denegado. Verifica tu API Key.";
        }

        agregarMensaje(mensajeError, "bot");
        console.error("Error:", error);
    }
}

// 🖱️ Botón enviar
sendBtn.addEventListener("click", enviarMensaje);

// ⌨️ Enter para enviar
input.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        event.preventDefault();
        enviarMensaje();
    }
});