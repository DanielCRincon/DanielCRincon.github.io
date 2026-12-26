# CV de Daniel Cabrera Rincón

Página publicada con GitHub Pages: https://danielcrincon.github.io

Español e inglés. La experiencia se muestra como una línea de tiempo donde se ven los trabajos simultáneos; al tocar cada uno se abre su detalle.

## Estructura

| Ruta | Contenido |
|---|---|
| `data/content.json` | Todo el texto, en los dos idiomas. Es lo único que se edita para cambiar el contenido |
| `index.html`, `css/styles.css`, `js/app.js` | Página, sin dependencias externas |
| `cv/` | CV en PDF, uno por idioma, con texto seleccionable |
| `scripts/generar_pdf.py` | Genera los PDF y `og-image.png` desde `data/content.json` |
| `fonts/` | Tipografía Archivo (licencia OFL) |

Después de cambiar `data/content.json`, ejecutar `python scripts/generar_pdf.py` para que los PDF coincidan con la página.

## Ver en local

```bash
python -m http.server 8000
```

## Publicación

Cada push a `main` actualiza el sitio.

## Contacto

danielcabrerarincon@gmail.com | [LinkedIn](https://linkedin.com/in/daniel-cabrera-ia) | [Edge Labs Dev](https://edgelabsdev.com)
