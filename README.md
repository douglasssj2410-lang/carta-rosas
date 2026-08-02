# 💐 Carta Mágica de Rosas 💐

Una experiencia web mágica y romántica construida con HTML, CSS y JavaScript.

## ✨ Características

### 🌙 Sistema Día/Noche Dinámico
- **De día**: Cielo azul hermoso con mariposas volando
- **De noche**: Noche estrellada con estrellas parpadeantes y luciérnagas estilo Minecraft
- Se actualiza automáticamente según la hora del sistema

### 💌 Carta Inicial
- Interfaz bonita con florecitas decorativas
- Campo para escribir un mensaje especial
- Sistema de PIN con fecha

### 🌹 Ramo Mágico de 100 Rosas
- 100 rosas cerradas esperando ser reveladas
- Al hacer clic en cada rosa:
  - La rosa florecerá con una animación hermosa
  - Aparecerá una tarjeta con un mensaje aleatorio
  - Se cierra automáticamente después de 3 minutos
- Cada rosa solo puede ser abierta una vez

### 💬 150+ Mensajes Aleatorios
- Mensajes románticos y especiales
- Se seleccionan al azar cada vez que abres una rosa
- Puedes agregar los tuyos propios editando `script.js`

## 📁 Estructura de Archivos

```
carta-rosas/
├── index.html      # Estructura HTML
├── styles.css      # Estilos y animaciones
├── script.js       # Lógica y funcionalidad
└── README.md       # Este archivo
```

## 🚀 Cómo Usar

1. **Abre `index.html` en tu navegador**
2. **Escribe tu mensaje especial** en la carta inicial
3. **Selecciona una fecha especial** (PIN)
4. **Haz clic en "Haz clic para entrar ✨"**
5. **Haz clic en las rosas** para revelar los mensajes
6. **Las tarjetas se cierran automáticamente** después de 3 minutos o cuando hagas clic fuera

## 🎨 Personalización

### Agregar más mensajes
En `script.js`, edita el array `mensajes`:

```javascript
const mensajes = [
    "Tu mensaje aquí ❤️",
    "Otro mensaje especial 💕",
    // ... más mensajes
];
```

### Cambiar colores
En `styles.css`, busca las propiedades de color:
- `#ff69b4` - Rosa principal
- `#ffb6d9` - Rosa secundario
- `#ff1493` - Rosa oscuro

### Ajustar horarios de día/noche
En `script.js`:

```javascript
let sunriseHour = 6;  // Amanecer
let sunsetHour = 18;  // Atardecer
```

## 🛠️ Tecnologías

- **HTML5**: Estructura semántica
- **CSS3**: Animaciones fluidas y diseño responsive
- **JavaScript Vanilla**: Sin dependencias externas
- **LocalStorage**: Guarda el mensaje inicial del usuario

## 📱 Responsive

Funciona perfectamente en:
- 🖥️ Escritorio
- 💻 Laptop
- 📱 Tablet
- 📲 Móvil

## 🎭 Animaciones Incluidas

- 🦋 Mariposas volando (día)
- ✨ Estrellas parpadeantes (noche)
- 🐛 Luciérnagas brillantes (noche)
- 🌸 Flores botando
- 🌹 Rosas floreciendo
- 💌 Tarjetas con efecto 3D
- 🎪 Transiciones suaves

## 💡 Tips

- Abre en navegador de escritorio para la mejor experiencia
- Prueba en diferentes horas del día para ver el cambio de tema
- Personaliza los mensajes según tus sentimientos
- Comparte el enlace con esa persona especial 💕

## 📄 Licencia

Libre para usar y modificar

---

**Hecho con ❤️ para hacer sonreír a alguien especial** 🌹✨