// Escena natural día/noche, contraseña y ramos para momentos especiales.
const bouquetMoments = [
    { title: 'Cuando te sientas triste', icon: '💐', message: 'Si hoy pesa un poquito el corazón, recuerda que no tienes que poder con todo a la vez. Estoy contigo, te amo y aquí siempre tendrás un lugar seguro para descansar.' },
    { title: 'Cuando te sientas enojada', icon: '🌹', message: 'Respira, mi amor. Está bien sentir enojo y tomarte tu tiempo. No tienes que resolverlo todo ahora; cuando quieras, aquí estaré para escucharte con cariño.' },
    { title: 'Cuando no sientas mi amor', icon: '💐', message: 'Aunque a veces no encuentre las palabras perfectas, mi amor por ti sigue aquí, firme y sincero. Vuelve a esta carta y recuerda cuánto significas para mí.' },
    { title: 'Cuando te sientas sola', icon: '🌷', message: 'Incluso en los días silenciosos, no estás sola. Te llevo conmigo en mis pensamientos y mi corazón siempre encuentra el camino de regreso a ti.' },
    { title: 'Cuando estemos lejos', icon: '💐', message: 'La distancia podrá separar nuestras manos por un rato, pero nunca cambia lo que siento por ti. Cada día lejos es un día menos para volver a abrazarte.' },
    { title: 'Cuando estés feliz', icon: '🌹', message: 'Guarda este momento bonito en tu corazón. Tu alegría también ilumina el mío; deseo que la vida te regale muchísimas razones más para sonreír.' },
    { title: 'Cuando extrañes a Dios', icon: '🌷', message: 'Dios está cerca aun cuando no logres sentirlo. Puedes hablar con Él con tus propias palabras; que su amor te dé calma, compañía y esperanza.' },
    { title: 'Cuando tus miedos te consuman', icon: '💐', message: 'No tienes que enfrentar todos tus miedos de una vez. Da un paso pequeño, respira y recuerda que eres más fuerte de lo que este momento te hace creer. Te acompaño.' }
];

let nightSceneBuilt = false;
let daySceneBuilt = false;

function installEnhancementStyles() {
    if (document.querySelector('link[data-romantic-enhancements]')) return;
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'enhancements.css';
    link.dataset.romanticEnhancements = 'true';
    document.head.appendChild(link);
}

function installLandscape() {
    if (!document.getElementById('tulipField')) {
        const field = document.createElement('div');
        field.id = 'tulipField';
        field.className = 'tulip-field';
        field.setAttribute('aria-hidden', 'true');
        for (let i = 0; i < 38; i++) {
            const flower = document.createElement('span');
            flower.className = 'field-tulip';
            flower.textContent = ['🌷', '🌷', '🌷', '🌸'][i % 4];
            flower.style.left = `${(i * 2.71 + Math.random() * 2) % 100}%`;
            flower.style.setProperty('--flower-size', `${18 + Math.random() * 22}px`);
            flower.style.setProperty('--flower-delay', `${Math.random() * 5}s`);
            field.appendChild(flower);
        }
        document.body.appendChild(field);
    }
    if (!document.getElementById('moon')) {
        const moon = document.createElement('div');
        moon.id = 'moon';
        moon.className = 'moon';
        moon.setAttribute('aria-label', 'Luna');
        moon.setAttribute('role', 'img');
        document.body.appendChild(moon);
    }
}

function updateTimeOfDay() {
    const hour = new Date().getHours();
    const isDay = hour >= 6 && hour < 18;
    document.body.classList.toggle('day', isDay);
    document.body.classList.toggle('night', !isDay);

    const stars = document.getElementById('stars');
    const fireflies = document.getElementById('fireflies');
    const butterflies = document.getElementById('butterflies');
    if (isDay) {
        stars?.replaceChildren();
        fireflies?.replaceChildren();
        if (butterflies && !daySceneBuilt) createButterflies();
        daySceneBuilt = true;
        nightSceneBuilt = false;
    } else {
        butterflies?.replaceChildren();
        if (!nightSceneBuilt) createStarsAndFireflies();
        nightSceneBuilt = true;
        daySceneBuilt = false;
    }
}

function createStarsAndFireflies() {
    const starsContainer = document.getElementById('stars');
    const fireflyContainer = document.getElementById('fireflies');
    if (!starsContainer || !fireflyContainer) return;
    starsContainer.replaceChildren();
    fireflyContainer.replaceChildren();

    for (let i = 0; i < 150; i++) {
        const star = document.createElement('span');
        star.className = 'star';
        star.style.left = `${Math.random() * 100}%`;
        star.style.top = `${Math.random() * 78}%`;
        star.style.setProperty('--twinkle-delay', `${Math.random() * 4}s`);
        star.style.setProperty('--star-size', `${1 + Math.random() * 2.5}px`);
        starsContainer.appendChild(star);
    }

    for (let i = 0; i < 42; i++) {
        const light = document.createElement('span');
        light.className = 'firefly';
        light.style.left = `${Math.random() * 100}%`;
        light.style.top = `${35 + Math.random() * 60}%`;
        light.style.setProperty('--drift-x', `${-35 + Math.random() * 70}px`);
        light.style.setProperty('--drift-y', `${-40 + Math.random() * 50}px`);
        light.style.setProperty('--fly-duration', `${5 + Math.random() * 8}s`);
        light.style.setProperty('--fly-delay', `${Math.random() * 8}s`);
        fireflyContainer.appendChild(light);
    }
}

function createButterflies() {
    const container = document.getElementById('butterflies');
    if (!container) return;
    container.replaceChildren();
    for (let i = 0; i < 5; i++) {
        const butterfly = document.createElement('span');
        butterfly.className = 'butterfly';
        butterfly.textContent = '🦋';
        butterfly.style.left = `${Math.random() * 90}%`;
        butterfly.style.top = `${15 + Math.random() * 65}%`;
        butterfly.style.animationDelay = `${i * 1.4}s`;
        container.appendChild(butterfly);
    }
}

function goToPassword() {
    document.getElementById('welcomeScreen')?.classList.add('hidden');
    document.getElementById('passwordScreen')?.classList.remove('hidden');
    document.getElementById('passwordInput')?.focus();
}

function validatePassword() {
    const input = document.getElementById('passwordInput');
    const error = document.getElementById('passwordError');
    if (!input || !error) return;

    if (input.value.trim() !== '0104') {
        error.textContent = '❌ Contraseña incorrecta. Intenta de nuevo.';
        input.value = '';
        input.setAttribute('aria-invalid', 'true');
        input.focus();
        return;
    }

    error.textContent = '';
    input.removeAttribute('aria-invalid');
    input.disabled = true;
    createHeartRain();
    setTimeout(() => {
        document.getElementById('passwordScreen')?.classList.add('hidden');
        document.getElementById('bouquetIntro')?.classList.remove('hidden');
        input.disabled = false;
    }, 900);
}

function createBouquetIntro() {
    if (document.getElementById('bouquetIntro')) return;
    const intro = document.createElement('section');
    intro.id = 'bouquetIntro';
    intro.className = 'screen hidden';
    intro.setAttribute('aria-labelledby', 'bouquetIntroTitle');
    intro.innerHTML = `
      <div class="bouquet-intro-card">
        <div class="intro-flower" aria-hidden="true">💐</div>
        <p class="intro-kicker">Hecho con todo mi amor</p>
        <h2 id="bouquetIntroTitle">Un ramo para cada momento</h2>
        <blockquote class="intro-poem">Y los poemas que te dedicaré toda la vida, porque tú eres mi vida.</blockquote>
        <p class="intro-copy">A continuación te daré una serie de ramos para diferentes momentos del día. Elige el que necesites y recuerda que mi amor te acompaña siempre.</p>
        <button class="bouquet-continue" type="button" onclick="goToBouquets()">Ver mis ramos <span aria-hidden="true">♡</span></button>
      </div>`;
    document.body.insertBefore(intro, document.getElementById('mainScreen'));
}

function goToBouquets() {
    document.getElementById('bouquetIntro')?.classList.add('hidden');
    document.getElementById('mainScreen')?.classList.remove('hidden');
    const title = document.getElementById('mainTitle');
    const subtitle = document.getElementById('subtitle');
    if (title) title.textContent = 'Ramos para cada momento';
    if (subtitle) subtitle.textContent = 'Elige el ramo que tu corazón necesita hoy';
    generateRoses();
}

function generateRoses() {
    const container = document.getElementById('rosesContainer');
    if (!container) return;
    container.classList.add('bouquet-grid');
    container.replaceChildren();

    bouquetMoments.forEach((moment, index) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'bouquet-option';
        button.setAttribute('aria-label', moment.title);
        button.innerHTML = `<span class="bouquet-art" aria-hidden="true"><span class="bouquet-leaf">🌿</span><span class="bouquet-flowers">${moment.icon}🌹</span><span class="bouquet-ribbon">♥</span></span><span class="bouquet-label"></span>`;
        button.querySelector('.bouquet-label').textContent = moment.title;
        button.addEventListener('click', () => showBouquetCard(moment));
        button.style.animationDelay = `${index * 70}ms`;
        container.appendChild(button);
    });
}

function showBouquetCard(moment) {
    const overlay = document.getElementById('cardOverlay');
    const content = document.getElementById('cardContent');
    if (!overlay || !content) return;
    content.replaceChildren();

    const heading = document.createElement('h2');
    heading.className = 'bouquet-message-title';
    heading.textContent = moment.title;
    const paragraph = document.createElement('p');
    paragraph.textContent = moment.message;
    content.append(heading, paragraph);
    overlay.classList.remove('hidden');
}

function closeCard() {
    document.getElementById('cardOverlay')?.classList.add('hidden');
}

function createHeartRain() {
    const container = document.getElementById('heartRain');
    if (!container) return;
    container.replaceChildren();
    for (let i = 0; i < 35; i++) {
        const heart = document.createElement('span');
        heart.className = 'heart';
        heart.textContent = '♡';
        heart.style.left = `${Math.random() * 100}%`;
        heart.style.animationDelay = `${Math.random() * 1.2}s`;
        container.appendChild(heart);
        setTimeout(() => heart.remove(), 9000);
    }
}

function goBack() {
    closeCard();
    document.getElementById('mainScreen')?.classList.add('hidden');
    document.getElementById('bouquetIntro')?.classList.remove('hidden');
}

document.addEventListener('DOMContentLoaded', () => {
    installEnhancementStyles();
    installLandscape();
    createBouquetIntro();
    updateTimeOfDay();
    setInterval(updateTimeOfDay, 60000);

    document.getElementById('passwordInput')?.addEventListener('keydown', event => {
        if (event.key === 'Enter') validatePassword();
    });
    document.addEventListener('keydown', event => {
        if (event.key === 'Escape') closeCard();
    });
});
