# 🧰 Toolbox App — Ionic Angular

Aplicación móvil/web multifuncional desarrollada con **Ionic Framework + Angular**.
Desarrollada por **Lizander Cross** — Programación Web, ITLA.

---

## 📋 Vistas incluidas

| # | Vista | API utilizada |
|---|-------|--------------|
| 1 | 🏠 Inicio | — (imagen caja de herramientas) |
| 2 | 👤 Predicción de Género | https://api.genderize.io |
| 3 | 🎂 Predicción de Edad | https://api.agify.io |
| 4 | 🎓 Universidades por país | https://adamix.net/proxy.php |
| 5 | 🌦️ Clima RD | https://api.open-meteo.com |
| 6 | ⚡ Pokémon | https://pokeapi.co/api/v2/pokemon |
| 7 | 📰 Noticias WordPress | https://blog.jetbrains.com/wp-json/wp/v2/posts |
| 8 | 👨‍💻 Acerca de | — (datos personales + foto) |

---

## 🚀 Instalación paso a paso

### 1. Requisitos previos

Asegúrate de tener instalado:

- **Node.js** v18 o superior → https://nodejs.org
- **npm** (viene con Node.js)
- **Ionic CLI** y **Angular CLI**

```bash
npm install -g @ionic/cli @angular/cli
```

### 2. Instalar dependencias

Abre la carpeta del proyecto en la terminal y ejecuta:

```bash
cd toolbox-app
npm install
```

### 3. Ejecutar en el navegador

```bash
ionic serve
```

Esto abrirá la app en `http://localhost:8100` automáticamente.

### 4. Vista mobile (recomendado)

En el navegador, presiona **F12** → ícono de dispositivo móvil (Toggle device toolbar) para ver la app en modo celular.

---

## 📁 Estructura del proyecto

```
toolbox-app/
├── src/
│   ├── app/
│   │   ├── pages/
│   │   │   ├── home/          → Pantalla principal con menú de herramientas
│   │   │   ├── gender/        → Predicción de género por nombre
│   │   │   ├── age/           → Predicción de edad por nombre
│   │   │   ├── university/    → Universidades por país
│   │   │   ├── weather/       → Clima de Santo Domingo, RD
│   │   │   ├── pokemon/       → Búsqueda de Pokémon
│   │   │   ├── wordpress/     → Noticias del blog JetBrains
│   │   │   └── about/         → Datos del desarrollador
│   │   ├── services/
│   │   │   ├── gender.service.ts
│   │   │   ├── age.service.ts
│   │   │   ├── university.service.ts
│   │   │   ├── weather.service.ts
│   │   │   ├── pokemon.service.ts
│   │   │   └── wordpress.service.ts
│   │   ├── app.component.ts   → Menú lateral (Side Menu)
│   │   └── app.routes.ts      → Rutas de la aplicación
│   ├── assets/
│   │   └── images/
│   │       └── profile.png    → Tu foto de perfil
│   ├── theme/
│   │   └── variables.scss     → Colores personalizados Ionic
│   ├── global.scss            → Estilos globales
│   └── index.html
├── package.json
├── angular.json
├── capacitor.config.ts
└── README.md
```

---

## 🎨 Funcionalidades detalladas

### Género
- Ingresa un nombre → consulta `genderize.io`
- Resultado **azul** si es masculino, **rosa** si es femenino
- Muestra probabilidad y número de muestras

### Edad
- Ingresa un nombre → consulta `agify.io`
- Clasifica: **Niño** (0–17), **Joven** (18–35), **Adulto** (36–59), **Anciano** (60+)
- Escala visual de categorías

### Universidades
- Ingresa un país en inglés (Ej: `Dominican Republic`, `United States`)
- Muestra nombre, dominio y enlace a cada universidad
- Botón para visitar el sitio web

### Clima RD
- Carga automática al abrir la vista
- Temperatura actual en Santo Domingo
- Humedad, velocidad del viento, descripción del clima
- Desliza hacia abajo para refrescar

### Pokémon
- Ingresa un nombre (Ej: `pikachu`, `charizard`, `mewtwo`)
- Muestra imagen oficial, experiencia base, altura, peso y habilidades
- Botón para reproducir el sonido del Pokémon

### Noticias WordPress
- Carga las últimas 3 noticias de `blog.jetbrains.com`
- Muestra imagen destacada, título, fecha y resumen
- Botón "Visitar noticia" abre el artículo original

### Acerca de
- Tu foto de perfil como protagonista
- Información académica y de contacto
- Botones directos para llamar, enviar correo, abrir GitHub y LinkedIn

---

## 🔧 Tecnologías utilizadas

- **Ionic Framework 7** — UI Components
- **Angular 17** — Framework base
- **TypeScript** — Lenguaje
- **SCSS** — Estilos
- **Capacitor** — Build nativo (Android/iOS)
- **HttpClient** — Consumo de APIs REST

---

## 📱 Build para Android (opcional)

```bash
ionic build
npx cap add android
npx cap open android
```

---

## 👨‍💻 Desarrollador

**Lizander Cross**
- 📧 lizander@email.com
- 📱 809-555-5555
- 🐙 github.com/lizander
- 💼 linkedin.com/in/lizander

---

*Toolbox App — Programación Web · ITLA · 2025*
