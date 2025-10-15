# 🎬 Landing Page - Portafolio de Videos Profesionales

Una landing page moderna y profesional para mostrar el portafolio de videos de tu agencia.

## ✨ Características

- 🎯 **Categorización de Videos**: Organiza tus videos por categorías (Realtors, Terapeutas, Doctores, etc.)
- 📱 **Diseño Responsive**: Se adapta perfectamente a todos los dispositivos
- 🎨 **Diseño Moderno**: Inspirado en las mejores prácticas de diseño web
- ⚡ **Rendimiento Optimizado**: Carga rápida y reproducción fluida
- 🎭 **Animaciones Suaves**: Transiciones y efectos visuales profesionales
- 🔍 **Filtros Dinámicos**: Filtra videos por categoría con un solo clic

## 📋 Requisitos Previos

- Navegador web moderno (Chrome, Firefox, Safari, Edge)
- Videos alojados en YouTube o Vimeo

## 🚀 Cómo Usar

### 1. Subir tus videos

**Opción A: YouTube (Recomendado)**
1. Ve a [YouTube Studio](https://studio.youtube.com)
2. Sube tus videos (puedes marcarlos como "No listado" para privacidad)
3. Copia el ID del video (ejemplo: `dQw4w9WgXcQ` de `https://youtube.com/watch?v=dQw4w9WgXcQ`)

**Opción B: Vimeo**
1. Ve a [Vimeo](https://vimeo.com)
2. Sube tus videos
3. Copia el ID del video

### 2. Configurar tus videos

Edita el archivo `script.js` y agrega tus videos en el array `videos`:

```javascript
const videos = [
    {
        id: 'video1',
        title: 'Nombre de tu video',
        description: 'Descripción del video',
        category: 'realtors', // o 'terapeutas', 'doctores', etc.
        youtubeId: 'TU_VIDEO_ID_AQUI',
        thumbnail: 'https://img.youtube.com/vi/TU_VIDEO_ID_AQUI/maxresdefault.jpg'
    },
    // Agrega más videos...
];
```

### 3. Personalizar categorías

Para agregar nuevas categorías:

1. En `index.html`, agrega un botón en la sección de filtros:
```html
<button class="filter-btn" data-category="nueva-categoria">Nueva Categoría</button>
```

2. En `script.js`, agrega el nombre en la función `getCategoryName`:
```javascript
const names = {
    'realtors': 'Realtors',
    'nueva-categoria': 'Nueva Categoría',
    // ...
};
```

### 4. Abrir la página

Simplemente abre `index.html` en tu navegador. No necesitas un servidor web.

## 🎨 Personalización

### Colores

Edita las variables CSS en `styles.css`:

```css
:root {
    --primary-color: #0066FF;      /* Color principal */
    --dark-bg: #0A0A0A;            /* Fondo oscuro */
    --dark-secondary: #1A1A1A;     /* Fondo secundario */
    --text-light: #FFFFFF;         /* Texto claro */
    --text-gray: #CCCCCC;          /* Texto gris */
}
```

### Textos

Edita los textos en `index.html` según tus necesidades.

## 📁 Estructura de Archivos

```
testimonios/
├── index.html          # Página principal
├── styles.css          # Estilos CSS
├── script.js           # Funcionalidad JavaScript
└── README.md           # Este archivo
```

## 🔧 Soluciones para Videos

### YouTube (Gratis)
- ✅ Gratis e ilimitado
- ✅ Reproductor optimizado
- ✅ Soporte para privacidad (unlisted)
- ✅ CDN global

### Vimeo (Profesional)
- ✅ Mejor calidad
- ✅ Sin publicidad
- ✅ Más control
- ⚠️ Plan gratuito limitado

### Cloudflare Stream (Empresarial)
- ✅ Streaming de alta calidad
- ✅ CDN global
- ✅ Analytics avanzado
- ⚠️ De pago

## 🌐 Desplegar Online

### Opción 1: Netlify (Gratis)
1. Ve a [Netlify](https://netlify.com)
2. Arrastra la carpeta del proyecto
3. ¡Listo! Tu sitio estará online

### Opción 2: Vercel (Gratis)
1. Ve a [Vercel](https://vercel.com)
2. Conecta tu repositorio de GitHub
3. Deploy automático

### Opción 3: GitHub Pages (Gratis)
1. Sube tu proyecto a GitHub
2. Ve a Settings > Pages
3. Selecciona la rama main
4. Tu sitio estará en `usuario.github.io/repositorio`

## 📱 Responsive Design

La página está optimizada para:
- 📱 Móviles (320px+)
- 📱 Tablets (768px+)
- 💻 Laptops (1024px+)
- 🖥️ Desktop (1440px+)

## 🎯 SEO y Performance

- ✅ Imágenes optimizadas (lazy loading)
- ✅ Código limpio y comentado
- ✅ Animaciones con CSS (no JavaScript pesado)
- ✅ Carga progresiva de contenido

## 🤝 Soporte

Si tienes preguntas o necesitas ayuda:
1. Revisa este README
2. Verifica que tus videos estén correctamente configurados
3. Asegúrate de usar IDs de video válidos

## 📄 Licencia

Este proyecto es de uso libre. Siéntete libre de modificarlo según tus necesidades.

---

**¡Disfruta mostrando tu portafolio de videos profesionales! 🎬✨**

