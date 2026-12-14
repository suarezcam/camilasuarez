# Sitio personal de Camila Suárez-Acevedo

Sitio estático en HTML y CSS, sin dependencias, para GitHub Pages.

## Estructura

```
index.html          Redirige a /es/
es/                 Siete páginas en español
assets/css/         Estilos (Manrope, azul petróleo, fondo blanco nieve)
assets/js/          Muestra el correo sin dejarlo en texto plano
assets/img/         Aquí va la foto
assets/files/       Aquí va el CV en PDF
```

## Pendientes antes de publicar

1. Foto: guarda la imagen como `assets/img/foto.jpg` y, en cada página, cambia
   `<div class="avatar" aria-hidden="true">CS</div>` por
   `<div class="avatar"><img src="../assets/img/foto.jpg" alt="Camila Suárez-Acevedo"></div>`.
2. CV: guarda el PDF como `assets/files/CV_Camila_Suarez-Acevedo.pdf`. Mientras no exista, el botón de la página CV da error 404.
3. Recursos: la página `es/recursos.html` tiene un texto provisional.
4. Versión en inglés: se agrega una carpeta `en/` con las mismas siete páginas y un enlace "EN" en la barra.
5. Dominio propio: crea un archivo `CNAME` en la raíz con el dominio (por ejemplo `camilasuarez.com`) y configura los registros A y CNAME en el registrador.

## Cómo publicar en GitHub Pages

1. Crea un repositorio y sube todo el contenido de esta carpeta a la raíz.
2. En Settings, Pages, elige la rama `main` y la carpeta `/ (root)`.
3. El sitio queda en `https://TU-USUARIO.github.io/NOMBRE-DEL-REPOSITORIO/`.

## Cómo probar en tu computador

Desde esta carpeta: `python3 -m http.server 8000` y abre `http://localhost:8000/es/`.
