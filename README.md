# My Space — Life Tracker + Diario de aprendizaje

Proyecto web listo para desplegar en Vercel.

## Ejecutar en local
1. Instala Node.js (versión LTS).
2. Abre una terminal en esta carpeta.
3. Ejecuta `npm install`.
4. Ejecuta `npm run dev`.
5. Abre la dirección local que indique Vite.

## Publicar en Vercel
1. Crea una cuenta en Vercel e inicia sesión.
2. Sube esta carpeta a un repositorio de GitHub.
3. En Vercel pulsa **Add New → Project** y conecta ese repositorio.
4. Framework: Vite. Build command: `npm run build`. Output directory: `dist`.
5. Pulsa **Deploy**. Vercel te dará una dirección `.vercel.app`.

## Datos
Los hábitos, tareas y notas se guardan en `localStorage` del navegador. No hay servidor ni sincronización entre dispositivos. Si borras los datos del navegador, se pueden perder.

El diario de aprendizaje es para conceptos, hipótesis ficticias y reflexión; no contiene herramientas para operar ni recomendaciones de inversión.
