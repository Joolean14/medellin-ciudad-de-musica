# Medellín Ciudad de Música

Sitio estático de [medellinciudaddemusica.com](https://medellinciudaddemusica.com), migrado de WordPress
a HTML, CSS y JavaScript planos para alojarlo en GitHub Pages.

## Estructura

```
index.html          Página de inicio
css/styles.css      Estilos del sitio (colores y tipografías en variables CSS)
js/main.js          Menú móvil, caja de WhatsApp y selector de idioma
assets/img/         Imágenes
assets/video/       Video del hero
```

## Desarrollo

No hay build ni dependencias. Para verlo en local:

```bash
python3 -m http.server 8000
```

y abrir <http://localhost:8000>.

## Servicios externos

El sitio no depende de ningún servidor propio. Lo único que carga desde fuera:

- Google Fonts (`Annie Use Your Telescope`, `Poppins`, `Lato`)
- Embed de la playlist de Spotify
- Widget de traducción de Google
- Enlaces a WhatsApp y a los sitios de los aliados

## Publicación

GitHub Pages sirve la rama `master` desde la raíz del repositorio.
El archivo `.nojekyll` evita que Jekyll procese los archivos.
