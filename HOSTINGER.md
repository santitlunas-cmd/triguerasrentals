# Guía rápida para subir el sitio a Hostinger

1. **Exporta los archivos**
   - Asegúrate de tener estos archivos listos para subir: `index.html`, `styles.css` y `script.js`.

2. **Entra a tu cuenta de Hostinger**
   - Ve a **hPanel → Hosting → Administrar**.

3. **Abre el Administrador de archivos**
   - En el menú lateral, selecciona **Archivos → Administrador de archivos**.
   - Entra a la carpeta **public_html** (o la carpeta que Hostinger indique para tu dominio principal).

4. **Sube los archivos**
   - Si ya hay un sitio anterior, respalda y elimina los archivos antiguos dentro de `public_html`.
   - Sube `index.html`, `styles.css` y `script.js` directamente en `public_html`.

5. **Conecta el dominio (si es necesario)**
   - En **Dominios → Administrar**, asegúrate de que `trigueras.com` apunte a este hosting.
   - En el registrador del dominio, apunta los **nameservers** a los de Hostinger si aún no están configurados.

6. **Verifica el sitio**
   - Abre `https://trigueras.com` en el navegador.
   - Si ves una versión anterior, limpia la caché del navegador o espera la propagación del DNS.

Si quieres un formulario funcional, puedes conectar un servicio externo (ej. Formspree o Netlify Forms) o integrar un backend propio.
