// Array de 150 mensajes románticos y especiales
const mensajes = [
    "Eres la razón por la que sonrío cada día ❤️",
    "Tu amor es lo más bonito que me ha pasado 💕",
    "Con cada rosa pienso en ti",
    "Te quiero más cada día que pasa",
    "Eres mi mayor bendición",
    "Tu sonrisa ilumina mi mundo 🌟",
    "Gracias por ser tú",
    "Contigo todo es posible",
    "Eres mi persona favorita",
    "Te amaré eternamente",
    "Cada momento contigo es especial",
    "Eres la mejor decisión que tomé",
    "Mi corazón es tuyo",
    "Eres mi hogar",
    "Te necesito en mi vida",
    "Contigo quiero envejecer",
    "Eres mi sueño hecho realidad",
    "Te quiero con todo mi ser",
    "Eres mi inspiración",
    "Cada día a tu lado es un regalo",
    "Tu amor me hace mejor persona",
    "Eres mi razón de vivir",
    "Contigo es donde quiero estar",
    "Te amo más que a nada en el mundo",
    "Eres lo más hermoso que veo",
    "Mi vida es mejor contigo",
    "Te quiero con locura",
    "Eres mi luz en la oscuridad",
    "Contigo mi corazón está en paz",
    "Eres todo lo que pedí",
    "Tu amor es mi fuerza",
    "Eres mi eternidad",
    "Te amo sin condiciones",
    "Contigo quiero todos mis días",
    "Eres mi ángel guardián",
    "Mi amor por ti es infinito",
    "Eres la mejor versión de felicidad",
    "Te quiero más de lo que puedo expresar",
    "Contigo todo tiene sentido",
    "Eres mi persona predilecta",
    "Te amo desde el alma",
    "Cada latido de mi corazón es para ti",
    "Eres mi fortaleza",
    "Contigo descubrí el amor verdadero",
    "Eres mi prioridad absoluta",
    "Te quiero cada segundo de cada día",
    "Mi mundo es mejor contigo",
    "Eres mi sonrisa más bonita",
    "Te amaré por siempre",
    "Eres mi paz interior",
    "Contigo siento que puedo volar",
    "Eres la razón de mi felicidad",
    "Te amo con todo mi corazón",
    "Eres mi vida",
    "Contigo soy completo",
    "Eres mi amor eterno",
    "Te quiero infinitamente",
    "Mi corazón te pertenece",
    "Eres todo para mí",
    "Contigo es donde me siento seguro",
    "Eres mi verdadero amor",
    "Te amo sin medida",
    "Eres la razón de mis sueños",
    "Contigo la vida es más bella",
    "Eres mi destino",
    "Te quiero con todo lo que tengo",
    "Mi alma te ama",
    "Eres mi único amor",
    "Contigo nace mi esperanza",
    "Eres mi ilusión hecha realidad",
    "Te amo por siempre jamás",
    "Eres mi razón de existir",
    "Contigo encontré el paraíso",
    "Eres mi amor verdadero",
    "Te quiero con pasión",
    "Mi vida sin ti no tiene color",
    "Eres mi inspiración diaria",
    "Contigo mi corazón canta",
    "Eres la razón de mi sonrisa",
    "Te amo profundamente",
    "Eres mi oasis en el desierto",
    "Contigo siento magia",
    "Eres mi amor del destino",
    "Te quiero más que a mi vida",
    "Mi corazón late por ti",
    "Eres mi sueño hermoso",
    "Contigo descubrí la felicidad",
    "Eres mi estrella fugaz",
    "Te amo sin límites",
    "Eres lo que mi alma buscaba",
    "Contigo el mundo es color de rosa",
    "Eres mi amor infinito",
    "Te quiero cada momento",
    "Mi vida es tu vida",
    "Eres mi corazón que late",
    "Contigo es mi lugar favorito",
    "Eres mi razón para sonreír",
    "Te amo eternamente",
    "Eres la mejor parte de mí",
    "Contigo mi corazón explota de amor",
    "Eres mi persona especial",
    "Te quiero sin fin",
    "Mi alma te ama profundamente",
    "Eres mi ángel del cielo",
    "Contigo es donde quiero morir",
    "Eres mi amanecer",
    "Te amo con todas mis fuerzas",
    "Eres mi universo completo",
    "Contigo brilla el sol más bonito",
    "Eres mi ser amado",
    "Te quiero hasta el infinito",
    "Mi corazón es tuyo para siempre",
    "Eres mi tesoro más valioso",
    "Contigo el tiempo se detiene",
    "Eres mi alma gemela",
    "Te amo con cada fibra de mi cuerpo",
    "Eres mi felicidad absoluta",
    "Contigo descubrí mi propósito",
    "Eres la mejor sorpresa de mi vida",
    "Te quiero con todo lo que soy",
    "Mi vida gira alrededor de ti",
    "Eres mi príncipe/princesa de cuento de hadas",
    "Contigo tengo fe en el amor",
    "Eres mi eternidad",
    "Te amo con locura y pasión",
    "Eres mi rayo de esperanza",
    "Contigo todo es posible",
    "Eres mi amor incondicional",
    "Te quiero sin arrepentimientos",
    "Mi corazón solo late por ti",
    "Eres mi dicha",
    "Contigo la magia existe",
    "Eres mi amor verdadero y eterno",
    "Te amo más de lo que jamás amaré a alguien",
    "Eres la respuesta a todas mis plegarias",
    "Contigo encontré mi hogar",
    "Eres mi amor de película",
    "Te quiero con todo mi ser",
    "Mi existencia tiene sentido contigo",
    "Eres mi razón de despertar cada mañana",
    "Contigo el amor es una realidad hermosa",
    "Eres mi amor eterno e infinito",
    "Te amo y siempre te amaré",
    "Eres mi victoria más grande",
    "Contigo soy la persona que quería ser",
    "Eres mi amor que transforma todo",
    "Te quiero hoy, mañana y siempre",
    "Mi corazón es un jardín de rosas contigo",
    "Eres mi luz eterna",
    "Contigo todo es hermoso",
    "Eres mi amor que no termina",
    "Te amo cada segundo de mi vida"
];

// Variables globales
let currentRosesInteracted = new Set();
let cardTimeout;
let sunriseHour = 6;
let sunsetHour = 18;

// Inicializar
window.addEventListener('load', () => {
    updateTimeOfDay();
    createStarsAndFireflies();
    createButterflies();
    setInterval(updateTimeOfDay, 60000); // Actualizar cada minuto
});

// Actualizar estado de día/noche
function updateTimeOfDay() {
    const now = new Date();
    const hour = now.getHours();
    
    if (hour >= sunriseHour && hour < sunsetHour) {
        document.body.classList.remove('night');
        document.body.classList.add('day');
        document.getElementById('stars').innerHTML = '';
        document.getElementById('fireflies').innerHTML = '';
        createButterflies();
    } else {
        document.body.classList.remove('day');
        document.body.classList.add('night');
        createStarsAndFireflies();
        document.getElementById('butterflies').innerHTML = '';
    }
}

// Crear estrellas y luciérnagas
function createStarsAndFireflies() {
    const starsContainer = document.getElementById('stars');
    starsContainer.innerHTML = '';
    
    // Estrellas
    for (let i = 0; i < 100; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 60 + '%';
        star.style.animationDelay = Math.random() * 3 + 's';
        starsContainer.appendChild(star);
    }
    
    // Luciérnagas
    const fireflyContainer = document.getElementById('fireflies');
    fireflyContainer.innerHTML = '';
    
    for (let i = 0; i < 15; i++) {
        const firefly = document.createElement('div');
        firefly.className = 'firefly';
        firefly.style.left = Math.random() * 100 + '%';
        firefly.style.top = Math.random() * 100 + '%';
        firefly.style.animationDuration = (15 + Math.random() * 15) + 's';
        firefly.style.animationDelay = Math.random() * 5 + 's';
        fireflyContainer.appendChild(firefly);
    }
}

// Crear mariposas
function createButterflies() {
    const butterfliesContainer = document.getElementById('butterflies');
    butterfliesContainer.innerHTML = '';
    
    const butterfliesEmojis = ['🦋', '🦋', '🦋', '🦋', '🦋'];
    
    butterfliesEmojis.forEach((emoji, index) => {
        const butterfly = document.createElement('div');
        butterfly.className = 'butterfly';
        butterfly.textContent = emoji;
        butterfly.style.left = Math.random() * 100 + '%';
        butterfly.style.top = Math.random() * 100 + '%';
        butterfly.style.animationDelay = index * 2 + 's';
        butterfliesContainer.appendChild(butterfly);
    });
}

// Ir a pantalla de contraseña con destello de flores
function goToPassword() {
    // Crear destello de flores
    createFlowerBurst();
    
    // Esperar a que termine la animación
    setTimeout(() => {
        document.getElementById('welcomeScreen').classList.add('hidden');
        document.getElementById('passwordScreen').classList.remove('hidden');
    }, 600);
}

// Crear destello de flores para transición
function createFlowerBurst() {
    const heartRain = document.getElementById('heartRain');
    const flowers = ['🌸', '🌺', '🌹', '💐', '🌼'];
    
    for (let i = 0; i < 30; i++) {
        const flower = document.createElement('div');
        flower.className = 'burst-flower';
        flower.textContent = flowers[Math.floor(Math.random() * flowers.length)];
        
        // Posición aleatoria
        const startX = Math.random() * window.innerWidth;
        const startY = Math.random() * window.innerHeight;
        flower.style.left = startX + 'px';
        flower.style.top = startY + 'px';
        
        // Cálculo de dirección de explosión
        const angle = (Math.PI * 2 * i) / 30;
        const distance = 200 + Math.random() * 200;
        const tx = Math.cos(angle) * distance;
        const ty = Math.sin(angle) * distance;
        
        flower.style.setProperty('--tx', tx + 'px');
        flower.style.setProperty('--ty', ty + 'px');
        
        heartRain.appendChild(flower);
        
        // Remover después de la animación
        setTimeout(() => flower.remove(), 1000);
    }
}

// Validar contraseña (01/04)
function validatePassword() {
    const passwordInput = document.getElementById('passwordInput');
    const errorMessage = document.getElementById('passwordError');
    const correctPassword = '0104'; // 01/04 sin diagonal
    const inputValue = passwordInput.value.replace('/', '');
    
    if (inputValue === correctPassword) {
        errorMessage.textContent = '';
        
        // Lluvia de corazones
        createHeartRain();
        
        // Pasar a pantalla principal después de la lluvia
        setTimeout(() => {
            document.getElementById('passwordScreen').classList.add('hidden');
            document.getElementById('mainScreen').classList.remove('hidden');
            generateRoses();
        }, 2000);
    } else {
        errorMessage.textContent = '❌ Contraseña incorrecta. Intenta de nuevo.';
        passwordInput.value = '';
        passwordInput.focus();
    }
}

// Crear lluvia de corazones
function createHeartRain() {
    const heartRain = document.getElementById('heartRain');
    heartRain.innerHTML = '';
    
    for (let i = 0; i < 50; i++) {
        const heart = document.createElement('div');
        heart.className = 'heart';
        heart.textContent = '❤️';
        heart.style.left = Math.random() * 100 + '%';
        heart.style.top = -50 + 'px';
        heart.style.animationDelay = Math.random() * 0.5 + 's';
        heart.style.animationDuration = (6 + Math.random() * 4) + 's';
        
        heartRain.appendChild(heart);
        
        // Remover después de la animación
        setTimeout(() => heart.remove(), 10000);
    }
}

// Generar las 100 rosas
function generateRoses() {
    const container = document.getElementById('rosesContainer');
    container.innerHTML = '';
    
    for (let i = 1; i <= 100; i++) {
        const roseDiv = document.createElement('div');
        roseDiv.className = 'rose';
        roseDiv.id = `rose-${i}`;
        roseDiv.innerHTML = `🌹<span class="rose-number">${i}</span>`;
        roseDiv.style.cursor = 'pointer';
        
        roseDiv.addEventListener('click', () => onRoseClick(i, roseDiv));
        container.appendChild(roseDiv);
    }
}

// Click en rosa
function onRoseClick(roseNumber, roseElement) {
    if (currentRosesInteracted.has(roseNumber)) {
        return; // Ya fue abierta
    }
    
    currentRosesInteracted.add(roseNumber);
    
    // Animar florecimiento
    roseElement.classList.add('bloomed');
    roseElement.innerHTML = `🌹<span class="rose-number">${roseNumber}</span>`;
    roseElement.style.cursor = 'not-allowed';
    roseElement.style.opacity = '0.7';
    
    // Mostrar tarjeta con mensaje
    showCard(getRandomMessage(), roseNumber);
}

// Obtener mensaje aleatorio
function getRandomMessage() {
    return mensajes[Math.floor(Math.random() * mensajes.length)];
}

// Mostrar tarjeta
function showCard(message, roseNumber) {
    const cardOverlay = document.getElementById('cardOverlay');
    const cardContent = document.getElementById('cardContent');
    
    // Limpiar timeout anterior
    if (cardTimeout) {
        clearTimeout(cardTimeout);
    }
    
    cardContent.textContent = message;
    cardOverlay.classList.remove('hidden');
    
    // Cerrar automáticamente después de 3 minutos (180000ms)
    cardTimeout = setTimeout(() => {
        closeCard();
    }, 180000);
}

// Cerrar tarjeta
function closeCard() {
    const cardOverlay = document.getElementById('cardOverlay');
    cardOverlay.classList.add('hidden');
    
    if (cardTimeout) {
        clearTimeout(cardTimeout);
    }
}

// Volver a pantalla inicial
function goBack() {
    document.getElementById('mainScreen').classList.add('hidden');
    document.getElementById('passwordScreen').classList.add('hidden');
    document.getElementById('welcomeScreen').classList.remove('hidden');
    
    // Resetear
    currentRosesInteracted.clear();
    document.getElementById('passwordInput').value = '';
    document.getElementById('passwordError').textContent = '';
    closeCard();
}

// Cerrar tarjeta con ESC
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeCard();
    }
});

// Enter en el input de contraseña
document.addEventListener('DOMContentLoaded', () => {
    const passwordInput = document.getElementById('passwordInput');
    if (passwordInput) {
        passwordInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                validatePassword();
            }
        });
    }
});