# Juntos Cambiamos el Mundo — Mockup Fase 3

Sitio estático (HTML + CSS, sin build step) con el sistema visual y las páginas trabajadas hasta ahora. Un proyecto de Testeha Estudio.

## Estructura

```
jcem-site/
├── index.html                       Home
├── sobre-el-proyecto.html           Sobre el proyecto
├── guia-estilo.html                 Guía de estilo visual (referencia)
├── historias/
│   ├── index.html                   Listado (24 historias reales, filtro por categoría)
│   ├── pablo-garcia-menchen.html    Plantilla de historia — ejemplo texto
│   ├── arantxa-garay-gordovil.html  Plantilla de historia — ejemplo audio
│   └── angel-camino-lamelas.html    Plantilla de historia — ejemplo vídeo
├── assets/
│   ├── style.css                    Sistema visual compartido
│   ├── logo.png
│   └── hashtag-personas.jpg
├── package.json
└── vercel.json
```

## Ver en local (localhost)

No hace falta instalar nada de forma permanente — usa `npx`:

```bash
cd jcem-site
npx serve . -l 3000
```

Abre `http://localhost:3000`. (Alternativa: extensión "Live Server" de VS Code, clic derecho sobre `index.html` → "Open with Live Server".)

## Descargar las imágenes reales de cada historia

Las 24 fichas tienen ya insertado el `<img>` apuntando a `assets/historias/{slug}.ext`, con el color de categoría como fallback mientras el archivo no existe. Para traer las fotos reales desde WordPress:

```bash
node scripts/download-images.mjs
```

Requiere Node 18+ (usa `fetch` nativo). Descarga las 24 imágenes destacadas directamente desde `juntoscambiamoselmundo.com` a `assets/historias/`. Solo funciona desde tu ordenador (yo no tengo acceso de red a tu dominio desde el chat), y solo hace falta ejecutarlo una vez.

## Subir a GitHub

```bash
cd jcem-site
git init
git add .
git commit -m "Fase 3: mockup JCEM"
git branch -M main
git remote add origin https://github.com/<tu-usuario>/<tu-repo>.git
git push -u origin main
```

## Desplegar en Vercel

Con el repo ya en GitHub:

1. [vercel.com/new](https://vercel.com/new) → importa el repositorio.
2. Framework preset: **Other** (es HTML/CSS estático, sin build).
3. Deploy. El `vercel.json` incluido activa URLs limpias (`/historias` en vez de `/historias/index.html`).

También puedes hacerlo desde CLI: `npx vercel`.

## Pendiente antes de producción

- Sustituir los placeholders de color en `assets/` y en las tarjetas de historias por fotografía real.
- Logos de clientes (si aplica) y textos legales (aviso legal, privacidad, cookies).
- Enlace real a Testeha Estudio (ahora mismo `href="#"` en el botón "Un proyecto de Testeha Estudio").
- Revisión editorial fina del cuerpo de texto de las historias (viene del export de WordPress, ligeramente limpiado).
