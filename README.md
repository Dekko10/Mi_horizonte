# Horizonte Vital — Bitácora de Experiencias y Recuerdos

Aplicación web progresiva (**PWA**) diseñada para registrar y preparar aquello que deseas **experimentar, conocer, aprender y compartir** en la vida, transformando cada vivencia completada en un recuerdo escrito.

## Estructura del Repositorio

```text
horizonte-vital/
├── index.html                 # Interfaz principal, vistas y modal de detalle/recuerdo
├── manifest.json              # Configuración PWA instalable en Android
├── sw.js                      # Service Worker con soporte offline para GitHub Pages
├── .nojekyll                  # Evita procesamiento Jekyll en GitHub Pages
├── README.md                  # Documentación del proyecto y flujo con IA
├── css/
│   └── styles.css             # Hoja de estilos personalizada
├── js/
│   └── app.js                 # Lógica de bitácora, importador JSON IA, checklists y recuerdos
└── icons/
    ├── icon.svg               # Icono vectorial principal
    ├── icon-192.png           # Icono Android (192x192)
    ├── icon-512.png           # Icono Android (512x512)
    ├── icon-maskable-512.png  # Icono adaptativo maskable para Android
    └── apple-touch-icon.png   # Icono iOS (180x180)
```

## Despliegue en GitHub Pages e Instalación en Android

1. Crea un repositorio nuevo en GitHub (por ejemplo `horizonte-vital`) y sube todos los archivos manteniendo la estructura de carpetas.
2. Ve a **Settings → Pages** en tu repositorio.
3. En **Source**, selecciona `Deploy from a branch`, elige la rama `main` y carpeta `/ (root)`, y guarda.
4. Abre la URL publicada desde **Google Chrome en Android**, toca el menú (`⋮`) y selecciona **Instalar aplicación** o **Agregar a la pantalla principal**.

## Flujo de Trabajo con IA

1. Dentro de la app, abre la pestaña **Importar IA** (`+ Pegar código IA`) y pulsa **Copiar Prompt Maestro**.
2. Pega el prompt en tu chat con la IA junto con tu lista de ideas (lugares, experiencias, habilidades, libros, películas o personas).
3. La IA investigará requisitos reales, mejores épocas, preparación y pasos accionables, devolviéndote un bloque JSON.
4. Pega ese JSON en el cuadro de la app y pulsa **Actualizar bitácora**.
