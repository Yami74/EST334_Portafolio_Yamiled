# Portafolio · EST334 Estadística Espacial — Yamiled

Portafolio de una sola página para GitHub Pages: tareas por unidad con vista
previa de PDF, descarga, video y enlaces externos. Tema oscuro/claro, buscador
y filtros. **Sin frameworks**: HTML + CSS + JS puro, funciona incluso abriendo
`index.html` con doble clic.

## Estructura

```
├── index.html          Página (no necesitas tocarla)
├── css/estilo.css      Estilos y temas
├── js/datos.js         ★ EL ÚNICO ARCHIVO QUE EDITAS (perfil + tareas)
├── js/app.js           Motor: arma la página a partir de datos.js
├── practicas/          Sube aquí tus PDF
└── img/foto.jpg        Tu foto (opcional; hay respaldo automático)
```

## Personalizar (3 pasos)

1. Abre `js/datos.js` y completa `PERFIL` (nombre completo, universidad,
   correo…). Los campos marcados con `← EDITA` son los pendientes.
2. Sube tus PDF a `practicas/` con los nombres registrados en cada tarea
   (`practicas/tarea-01.pdf`, etc.).
3. Sube tu foto como `img/foto.jpg` (vertical 4:5 recomendado).

### Agregar una tarea nueva

Copia un bloque `{ ... }` dentro de `TAREAS` en `js/datos.js` y cambia los
campos. Contadores, unidades, filtros y botones se actualizan solos.
Si usas `unidad: 3`, el grupo "Unidad III" aparece automáticamente.

## Publicar en GitHub Pages

```bash
git init
git add .
git commit -m "Portafolio inicial"
git branch -M main
git remote add origin https://github.com/Yami74/EST334_Portafolio_Yamiled.git
git push -u origin main
```

Luego en GitHub: **Settings → Pages → Deploy from a branch → main / (root)**.
En 1–2 minutos el sitio queda en:
`https://yami74.github.io/EST334_Portafolio_Yamiled/`

> Las rutas son relativas, así que el repositorio puede llamarse como quieras.
