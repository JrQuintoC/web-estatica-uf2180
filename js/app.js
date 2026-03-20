// 1. Efecto de revelado al hacer scroll
const revealElements = document.querySelectorAll('.reveal');

const scrollReveal = () => {
    revealElements.forEach(el => {
        const elementTop = el.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        if (elementTop < windowHeight - 50) {
            el.classList.add('active');
        }
    });
};

window.addEventListener('scroll', scrollReveal);
// Ejecutar una vez al cargar por si hay elementos visibles
scrollReveal();

// 2. Lógica del Chat de "IA"
const chatWindow = document.getElementById('chat-window');
const userInput = document.getElementById('user-input');
const sendBtn = document.getElementById('send-btn');

const aiResponses = {
    "react": "React sigue dominando con los Server Components y un enfoque en la hidratación parcial.",
    "ia": "La IA generativa está permitiendo crear interfaces dinámicas que se auto-escriben en tiempo real.",
    "futuro": "El futuro de la web es descentralizado (Web3) y altamente optimizado por WebAssembly.",
    "default": "Interesante pregunta. Esa tecnología está cambiando la forma en que construimos el mundo digital."
};

function addMessage(text, sender) {
    const div = document.createElement('div');
    div.classList.add('msg', sender);
    div.textContent = text;
    chatWindow.appendChild(div);
    chatWindow.scrollTop = chatWindow.scrollHeight;
}

sendBtn.addEventListener('click', () => {
    const query = userInput.value.toLowerCase().trim();
    if (query === "") return;

    addMessage(userInput.value, 'user');
    userInput.value = "";

    // Simular procesamiento de "IA"
    setTimeout(() => {
        let response = aiResponses.default;
        if (query.includes("react")) response = aiResponses.react;
        else if (query.includes("ia") || query.includes("inteligencia")) response = aiResponses.ia;
        else if (query.includes("futuro")) response = aiResponses.futuro;
        
        addMessage(response, 'bot');
    }, 600);
});

// Permitir enviar con la tecla Enter
userInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') sendBtn.click();
});

document.addEventListener('DOMContentLoaded', () => {
    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            // Captura de datos
            const formData = {
                nombre: document.getElementById('nombre').value,
                email: document.getElementById('email').value,
                mensaje: document.getElementById('mensaje').value
            };

            // Simulación de envío (Aquí podrías integrar una API como Formspree o EmailJS)
            console.log("Datos enviados:", formData);

            // Feedback al usuario
            formStatus.textContent = "¡Gracias! Tu mensaje ha sido enviado con éxito.";
            formStatus.style.color = "green";

            // Limpiar el formulario
            contactForm.reset();
        });
    }
});