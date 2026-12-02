# Progreso de NovaScale Digital

## Completado

- Página principal estática en HTML, CSS y JavaScript, con diseño adaptable, logotipo de NovaScale Digital, animaciones suaves y SEO básico.
- Inglés estadounidense como idioma predeterminado y selector de español. Los textos comerciales se enfocan en pequeñas empresas de Estados Unidos.
- Secciones de inicio, servicios, portafolio, precios, presentación de la agencia, preguntas frecuentes, contacto y pie de página.
- Precios vigentes en USD: diseño web $99, diseño gráfico $29 y edición de video $49.
- Formulario de contacto que prepara un borrador con `mailto`. El envío se hace desde la aplicación de correo. El destinatario se configura en `config.js`.
- Royal Cuts Barbershop está integrado como concepto ficticio. Incluye vista previa web, enlace al sitio completo, galería ampliable de cinco piezas originales con miniaturas optimizadas, video promocional con controles y enlace al formulario de contacto.
- La web independiente de Royal Cuts incluye seis servicios con precios, galerías ilustradas, horarios de ejemplo, preguntas frecuentes y una reserva interactiva que no envía datos ni guarda información personal.
- Urban Burger y Elite Auto tienen tarjetas conceptuales preparadas para futuras ampliaciones.

## Archivos y verificación local

- La página principal se abre con `index.html`. Sus archivos de apoyo son `styles.css`, `app.js`, `config.js` y `brand-mark.jpg`. El PNG original del logotipo está en la raíz.
- Los recursos de Royal Cuts están en `portfolio/Royal-cuts/`, con las subcarpetas `website/`, `designs/`, `thumbnails/` y `videos/`. La carpeta `website/` conserva el emblema original y sus versiones optimizadas.
- Las rutas de la vista previa y del material multimedia coinciden exactamente con `portfolio/Royal-cuts/`. El control local reprodujo un HTTP 404 con la ruta antigua en minúsculas y verificó las rutas corregidas mediante HTTP.
- El portafolio usa `videos/promotional-faststart.mp4` (8.640.357 bytes, H.264 y AAC). Los datos de audio y video son idénticos a los del MP4 original, que se conserva. La galería carga primero las miniaturas y abre los originales al seleccionarlos.
- Para futuros proyectos, conserva la capitalización exacta y usa rutas relativas. Ejecuta `powershell -NoProfile -ExecutionPolicy Bypass -File scripts/Test-PortfolioMedia.ps1` antes de subir los cambios. Añade `-BaseUrl` con la URL del sitio para verificar también HTTP, tipos MIME y solicitudes parciales del MP4.
- El código y los recursos están guardados en disco. Esta carpeta no pertenece a un repositorio Git local y la revisión no incluyó una publicación.

## Pendiente

- Confirmar los recursos de Royal Cuts directamente en el despliegue de Cloudflare Pages y en la rama de GitHub que lo alimenta.
- Sustituir `quotes@example.com` por el correo empresarial definitivo en `config.js`.
- Completar la revisión visual y las pruebas de volumen y pantalla completa en los navegadores y dispositivos restantes.
- Incorporar fotografías autorizadas a las galerías de cortes e instalaciones de Royal Cuts y ampliar los conceptos de Urban Burger y Elite Auto cuando estén disponibles.
