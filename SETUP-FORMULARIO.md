# Conectar el formulario a Google Sheets + mail

Cada consulta del formulario se guarda automáticamente en una planilla de Google Sheets (base de posibles clientes) y manda un mail de aviso a `cantiere.obra@gmail.com`.

## Pasos (tarda 3 minutos)

1. Creá una planilla nueva en [Google Sheets](https://sheets.new) (por ejemplo: **Cantiere · Consultas Web**).
2. En el menú superior andá a **Extensiones → Apps Script**.
3. Borrá el código que aparece por defecto, pegá el contenido completo de `google-apps-script/Code.gs` y guardá (`Ctrl + S`).
4. Hacé clic en **Implementar → Nueva implementación**:
   - Tipo: **Aplicación web**
   - Ejecutar como: **Yo**
   - Quién tiene acceso: **Cualquier usuario**
   - Hacé clic en **Implementar** y aceptá los permisos de Google (puede aparecer "Esta app no está verificada" → **Configuración avanzada → Ir a Proyecto (no seguro)**).
5. Copiá la **URL de la aplicación web** (termina en `/exec`).
6. Abrí `assets/js/data.js` y pegá esa URL en `formEndpoint`:
   ```js
   formEndpoint: 'https://script.google.com/macros/s/TU_ID_AQUI/exec',
   ```

¡Listo! Probá mandar una consulta desde el sitio: debería aparecer una fila nueva en la pestaña **Consultas** de tu planilla y llegarte un mail a `cantiere.obra@gmail.com`.
