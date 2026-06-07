# 🐉 Dragon Ball Explorer

![Dragon Ball Explorer](https://dragonball-api.com/logo.png)

Aplicación web de una sola página (SPA) desarrollada con **React 19 + Vite** que consume la API pública de Dragon Ball para explorar personajes, razas, poderes y afiliaciones del universo Dragon Ball.

---

## 📸 Vista Previa

![alt text](docs/vista.png)

---

## ✨ Características

- 🏠 **Home**: Hero section con nombre del proyecto, descripción y listado de personajes destacados
- 📜 **Personajes**: Listado completo con filtro por raza interactivo
- 🔍 **Detalle**: Página individual de cada personaje con descripción, transformaciones y planeta de origen
- 🌐 **Consumo de API**: Datos en tiempo real desde [dragonball-api.com](https://dragonball-api.com)
- 🎨 **UI moderna**: Diseño oscuro con componentes Shadcn/ui y Tailwind CSS
- ⚡ **Loaders**: Skeletons animados mientras cargan los datos
- 🔗 **Navegación**: React Router DOM con rutas definidas

---

## 🚀 Tecnologías Usadas

| Tecnología | Versión | Uso |
|------------|---------|-----|
| React | 19 | Framework principal |
| Vite | 6 | Bundler y dev server |
| React Router DOM | 6 | Navegación entre rutas |
| Axios | 1.x | Consumo de API REST |
| Tailwind CSS | 4 | Estilos utilitarios |
| Shadcn/ui | 4 | Componentes UI (Card, Badge, Button, Skeleton) |
| Dragon Ball API | pública | Fuente de datos |

---

## 🛠️ Pasos para ejecutar el proyecto

### Requisitos previos
- Node.js v18 o superior
- npm v9 o superior

### Instalación

```bash
# 1. Clona el repositorio
git clone https://github.com/TU_USUARIO/dragonball-react.git

# 2. Entra a la carpeta del proyecto
cd dragonball-react

# 3. Instala las dependencias
npm install

# 4. Corre el servidor de desarrollo
npm run dev
```

Abre tu navegador en **http://localhost:5173**

### Build para producción

```bash
npm run build
```

---

## 🌐 Rutas de la Aplicación

| Ruta | Descripción |
|------|-------------|
| `/` | Home con hero y personajes destacados |
| `/entities` | Listado completo con filtro por raza |
| `/character/:id` | Detalle individual del personaje |

---

## 🔌 API Utilizada

**Dragon Ball API** — [https://dragonball-api.com/api/characters](https://dragonball-api.com/api/characters)

| Endpoint | Descripción |
|----------|-------------|
| `GET /api/characters?page=1&limit=20` | Lista paginada de personajes |
| `GET /api/characters/:id` | Detalle de un personaje |

---

## 🚢 Deploy

🔗 **Aplicación en producción:** [TU_LINK_VERCEL_AQUI](#)

---

## 🎥 Video Demostrativo

📹 **Ver en YouTube:** [TU_LINK_YOUTUBE_AQUI](#)

El video muestra:
- La app en funcionamiento con todas las rutas
- Consumo de la API en tiempo real
- Filtro de razas interactivo
- Detalle de personajes
- Repositorio y deploy

---

## 👨‍💻 Autor

**Harold Salvador**
- GitHub: [@haroldsalvador-ux](https://github.com/haroldsalvador-ux)
- Institución: TECSUP
