# Nuestro Rewind

Un "Spotify Wrapped" de nuestra relación: slides a pantalla completa pensadas para verse en el celular.

## Cómo se usa

- Toca a la derecha para avanzar y a la izquierda para retroceder.
- Mantén presionado para pausar.
- Cada slide avanza sola después de unos segundos.

## Personalizar el contenido

Todo el contenido vive en [src/data/story.js](src/data/story.js). Cada elemento de `STORY_SLIDES` es una slide.

| Tipo | Para qué sirve | Campos principales |
| --- | --- | --- |
| `intro` | Portada | `eyebrow`, `title`, `subtitle` |
| `stat` | Número animado | `eyebrow`, `value`, `unit`, `caption` |
| `photo` | Foto con texto | `photo`, `eyebrow`, `caption`, `date` |
| `messages` | Chat con burbujas | `eyebrow`, `messages[{ author, text }]` |
| `outro` | Cierre | `title`, `text` |
| `scratch` | Raspa y gana (última slide, no avanza sola) | `eyebrow`, `title`, `hint`, `prize{ emoji, label, caption }`, `actionLabel` |

Para cambiar el destino sorpresa, edita `prize.label` en la slide `next-destination` de [src/data/story.js](src/data/story.js).

- Cambia `RELATIONSHIP_START_DATE` para que el contador de días sea el real.
- Guarda las fotos en `public/photos/` y referéncialas como `/photos/01.webp`. Usa WebP de máximo ~1080 px de ancho para que carguen rápido.
- Optimiza las fotos antes de subirlas (ancho máximo ~1200px, formato JPG o WebP) para que carguen rápido en datos móviles.
- Cada slide acepta `theme` (`rose`, `night`, `sunset`, `ocean`, `gold`) y `duration` en milisegundos.

## Música de fondo

Al abrir el enlace aparece una pantalla con el botón **Comenzar**. Ese toque es necesario porque los celulares no permiten reproducir audio hasta que la persona interactúa.

1. Consigue el archivo de audio de la canción.
2. Guárdalo como `public/music/die-with-a-smile.mp3`. Para usar otro nombre o canción, cambia `MUSIC_SRC` en [src/constants/musicConfig.js](src/constants/musicConfig.js).
3. Ajusta el volumen con `MUSIC_VOLUME` (de 0 a 1).

La música se repite en bucle, se pausa si cambias de app y hay un botón 🔊 para silenciarla. Si el archivo no existe, la app funciona igual y oculta el botón.

Una canción comercial en un sitio público puede ser retirada por derechos de autor. Si te preocupa, usa un repositorio privado o una versión que tengas licenciada.

## Desarrollo

```bash
npm install
npm run dev
npm test
npm run build
```

`npm run dev` expone el servidor en la red local: abre en tu celular la URL que aparece como `Network` (debe estar en el mismo WiFi que el computador).

## Publicar en Vercel

1. Sube el repositorio a GitHub.
2. En Vercel: **Add New → Project** e importa el repositorio. Detecta Vite automáticamente (build `npm run build`, salida `dist`).
3. Cuando termine el deploy, copia la URL (por ejemplo `https://nuestro-rewind.vercel.app`).

## Generar el QR

Pega la URL de Vercel en cualquier generador de QR (por ejemplo [qr-code-generator.com](https://www.qr-code-generator.com) o `npx qrcode "https://tu-url.vercel.app" -o qr.png`) e imprímelo o envíalo.

## Privacidad

Cualquiera con la URL puede ver el contenido, y las fotos en `public/` quedan en el repositorio. Usa un repositorio privado y, si quieres, activa **Password Protection** en Vercel (plan Pro) o usa una URL poco predecible.
