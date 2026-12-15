# BiciMarket

## Archivos
- `index.html`: estructura de la página y componentes Bootstrap.
- `css/styles.css`: estilos propios.
- `js/script.js`: catálogo, filtros, formulario y componentes interactivos.

## Cómo abrirlo en Visual Studio Code
1. Descomprime `BiciMarket.zip`.
2. Abre Visual Studio Code.
3. Selecciona **File > Open Folder** y abre la carpeta `BiciMarket`.
4. Abre `index.html`.
5. Puedes ejecutar la página con la extensión **Live Server** (clic derecho sobre `index.html` > Open with Live Server).

## Incluye
- Bootstrap 5.3.3 por CDN.
- Catálogo de bicicletas nuevas y usadas.
- Filtros por texto, categoría, condición y precio máximo.
- Formulario para publicar bicicletas.
- Modal de detalles.
- Tooltips, Popover y Toast.
- Guardado local de publicaciones mediante `localStorage`.

## Importante sobre la API
Esta versión es un prototipo funcional de frontend. Usa datos de ejemplo y `localStorage` para que puedas probarlo sin configurar un servidor. El código deja indicado dónde conectar los endpoints REST (`GET /bicicletas` y `POST /bicicletas`) cuando tengas tu API.
