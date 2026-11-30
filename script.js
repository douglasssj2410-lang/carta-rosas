// Experiencia romántica: paisajes de día y noche, carta y ramos para cada momento.
const bouquetMoments = [
    { title: 'Cuando te sientas triste', icon: '🌹', message: 'Si hoy pesa un poquito el corazón, recuerda que no tienes que poder con todo a la vez. Estoy contigo, te amo y aquí siempre encontrarás un lugar seguro.' },
    { title: 'Cuando te sientas enojada', icon: '🌷', message: 'Respira, mi amor. Está bien sentir enojo y tomarte tu tiempo. Cuando quieras hablar, aquí estaré para escucharte con cariño.' },
    { title: 'Cuando no sientas mi amor', icon: '🌹', message: 'Aunque a veces no encuentre las palabras perfectas, mi amor por ti sigue aquí, firme y sincero. Vuelve a esta carta y recuerda cuánto significas para mí.' },
    { title: 'Cuando te sientas sola', icon: '🌷', message: 'Incluso en los días silenciosos, no estás sola. Te llevo conmigo en mis pensamientos y mi corazón siempre encuentra el camino de regreso a ti.' },
    { title: 'Cuando estemos lejos', icon: '🌹', message: 'La distancia podrá separar nuestras manos por un rato, pero nunca cambia lo que siento por ti. Cada día lejos es un día menos para volver a abrazarte.' },
    { title: 'Cuando estés triste', icon: '🌷', message: 'Date permiso de sentir y de descansar. No tienes que fingir que todo está bien; aquí tienes mi abrazo, mi paciencia y todo mi cariño.' },
    { title: 'Cuando estés feliz', icon: '🌹', message: 'Guarda este momento bonito en tu corazón. Tu alegría también ilumina el mío; deseo que la vida te regale muchísimas razones más para sonreír.' },
    { title: 'Cuando extrañes a Dios', icon: '🌷', message: 'Dios está cerca aun cuando no logres sentirlo. Puedes hablar con Él con tus propias palabras; que su amor te dé calma, compañía y esperanza.' },
    { title: 'Cuando tus miedos te consuman', icon: '🌹', message: 'No tienes que enfrentar todos tus miedos de una vez. Da un paso pequeño, respira y recuerda que eres más fuerte de lo que esos miedos te hacen creer.' },
    { title: 'Los poemas que te dedicaré toda la vida', icon: '📜', message: 'Porque tú eres mi vida, quiero seguir encontrando palabras para decirte cuánto te amo. Este ramo guarda todos los poemas que aún me quedan por escribirte.' }
];

let nightSceneBuilt = false;
let daySceneBuilt = false;
let bouquetCardTimer;

function loadRomanticStyles() {
    ['enhancements.css', 'night-sky.css'].forEach(file => {
        if (document.querySelector(`link[data-romantic-style="${file}"]`)) return;
        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = file;
        link.dataset.romanticStyle = file;
        document.head.appendChild(link);
    });
}

function buildLandscape() {
    if (!document.getElementById('tulipField')) {
        const field = document.createElement('div');
        field.id = 'tulipField';
        field.className = 'tulip-field';
        field.setAttribute('aria-hidden', 'true');
        for (let i = 0; i < 80; i++) {
            const flower = document.createElement('span');
            flower.className = 'field-tulip';
            flower.textContent = ['🌷', '🌷', '🌷', '🌸'][i % 4];
            flower.style.left = `${(i * 1.31 + Math.random() * 1.5) % 100}%`;
            flower.style.setProperty('--flower-size', `${18 + Math.random() * 28}px`);
            flower.style.setProperty('--flower-delay', `${Math.random() * 5}s`);
            field.appendChild(flower);
        }
        document.body.appendChild(field);
    }
    if (!document.getElementById('moon')) {
        const moon = document.createElement('div');
        moon.id = 'moon';
        moon.className = 'moon';
        moon.setAttribute('role', 'img');
        moon.setAttribute('aria-label', 'Luna llena');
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
        if (!daySceneBuilt && butterflies) createButterflies();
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
    const stars = document.getElementById('stars');
    const lights = document.getElementById('fireflies');
    if (!stars || !lights) return;
    stars.replaceChildren();
    lights.replaceChildren();

    for (let i = 0; i < 190; i++) {
        const star = document.createElement('span');
        star.className = 'star';
        star.style.left = `${Math.random() * 100}%`;
        star.style.top = `${Math.random() * 77}%`;
        star.style.setProperty('--twinkle-delay', `${Math.random() * 4}s`);
        star.style.setProperty('--star-size', `${1 + Math.random() * 2.5}px`);
        stars.appendChild(star);
    }
    for (let i = 0; i < 90; i++) {
        const light = document.createElement('span');
        light.className = 'firefly';
        light.style.left = `${Math.random() * 100}%`;
        light.style.top = `${34 + Math.random() * 62}%`;
        light.style.setProperty('--drift-x', `${-42 + Math.random() * 84}px`);
        light.style.setProperty('--drift-y', `${-38 + Math.random() * 58}px`);
        light.style.setProperty('--fly-duration', `${4 + Math.random() * 7}s`);
        light.style.setProperty('--fly-delay', `${Math.random() * 8}s`);
        lights.appendChild(light);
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
    }, 850);
}

function createBouquetIntro() {
    if (document.getElementById('bouquetIntro')) return;
    const intro = document.createElement('section');
    intro.id = 'bouquetIntro';
    intro.className = 'screen hidden floral-letter-screen';
    intro.setAttribute('aria-labelledby', 'bouquetIntroTitle');
    intro.innerHTML = `
      <article class="bouquet-intro-card floral-letter">
        <div class="letter-flower-corners" aria-hidden="true"><span>🌷</span><span>🌹</span><span>🌹</span><span>🌷</span></div>
        <div class="letter-flower-garland" aria-hidden="true">🌷　🌹　🌷　🌹　🌷　🌹　🌷</div>
        <div class="intro-flower" aria-hidden="true">💐</div>
        <p class="intro-kicker">Una carta para ti, mi amor</p>
        <h2 id="bouquetIntroTitle">Un ramo para cada momento</h2>
        <div class="letter-divider" aria-hidden="true">✦ ❀ ✦</div>
        <blockquote class="intro-poem">“Los poemas que te dedicaré toda la vida, porque tú eres mi vida.”</blockquote>
        <p class="intro-copy">A continuación te daré una serie de ramos para diferentes momentos del día. Abre el que necesites y deja que estas flores te recuerden cuánto te amo.</p>
        <p class="intro-signature">Con todo mi amor, siempre 💌</p>
        <button class="bouquet-continue" type="button" onclick="goToBouquets()">Abrir mi jardín de ramos <span aria-hidden="true">♡</span></button>
        <div class="letter-flower-garland bottom-garland" aria-hidden="true">🌹　🌷　🌹　🌷　🌹　🌷　🌹</div>
      </article>`;
    document.body.insertBefore(intro, document.getElementById('mainScreen'));
}

function goToBouquets() {
    document.getElementById('bouquetIntro')?.classList.add('hidden');
    const main = document.getElementById('mainScreen');
    main?.classList.remove('hidden');
    main?.classList.add('bouquet-picker-screen');
    const title = document.getElementById('mainTitle');
    const subtitle = document.getElementById('subtitle');
    if (title) title.textContent = 'Ramos para cada momento';
    if (subtitle) subtitle.textContent = 'Elige una flor y deja que se abra para ti';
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
        button.innerHTML = `<span class="bouquet-art" aria-hidden="true"><span class="bouquet-sprig">🌿</span><span class="bouquet-flowers">${moment.icon}🌹🌷</span><span class="bouquet-ribbon">♥</span></span><span class="bouquet-label"></span>`;
        button.querySelector('.bouquet-label').textContent = moment.title;
        button.addEventListener('click', () => openBouquet(moment));
        button.style.animationDelay = `${index * 65}ms`;
        container.appendChild(button);
    });
}

function openBouquet(moment) {
    createOpeningFlowers();
    window.setTimeout(() => showBouquetCard(moment), 520);
}

function createOpeningFlowers() {
    const layer = document.createElement('div');
    layer.className = 'bouquet-opening-layer';
    layer.setAttribute('aria-hidden', 'true');
    const flowers = ['🌹', '🌷', '🌸', '🌺', '🍃', '✨'];
    for (let i = 0; i < 28; i++) {
        const petal = document.createElement('span');
        petal.className = 'opening-petal';
        petal.textContent = flowers[i % flowers.length];
        petal.style.left = '50%';
        petal.style.top = '50%';
        const angle = (Math.PI * 2 * i) / 28;
        const distance = 90 + Math.random() * 230;
        petal.style.setProperty('--petal-x', `${Math.cos(angle) * distance}px`);
        petal.style.setProperty('--petal-y', `${Math.sin(angle) * distance}px`);
        petal.style.setProperty('--petal-delay', `${Math.random() * 110}ms`);
        layer.appendChild(petal);
    }
    document.body.appendChild(layer);
    setTimeout(() => layer.remove(), 1300);
}

function showBouquetCard(moment) {
    const overlay = document.getElementById('cardOverlay');
    const content = document.getElementById('cardContent');
    if (!overlay || !content) return;
    content.replaceChildren();
    const heading = document.createElement('h2');
    heading.className = 'bouquet-message-title';
    heading.textContent = moment.title;
    const bouquet = document.createElement('div');
    bouquet.className = 'hundred-roses-bouquet';
    bouquet.setAttribute('role', 'img');
    bouquet.setAttribute('aria-label', 'Ramo de 100 rosas');
    for (let i = 0; i < 20; i++) {
        const rose = document.createElement('span');
        rose.textContent = '🌹';
        bouquet.appendChild(rose);
    }
    const caption = document.createElement('small');
    caption.textContent = 'Un ramo de 100 rosas para ti';
    bouquet.appendChild(caption);
    const paragraph = document.createElement('p');
    paragraph.textContent = moment.message;
    content.append(heading, bouquet, paragraph);
    overlay.classList.remove('hidden');
    if (bouquetCardTimer) clearTimeout(bouquetCardTimer);
    bouquetCardTimer = setTimeout(closeCard, 180000);
}

function closeCard() {
    document.getElementById('cardOverlay')?.classList.add('hidden');
    if (bouquetCardTimer) clearTimeout(bouquetCardTimer);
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
    loadRomanticStyles();
    buildLandscape();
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
