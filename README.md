# Luna · v0.1.0 (pruebas)

PWA estática para GitHub Pages. Subir los archivos a la raíz del repositorio y activar Pages desde `main / (root)`.

La API de Apps Script debe implementar login, me, sessions, revokeSession y logout. Las claves de acceso no se incluyen en el repositorio. La opción de recordar sesión guarda únicamente el token de sesión en localStorage; sin ella se utiliza sessionStorage. El service worker almacena exclusivamente archivos de interfaz, no respuestas de la API. Si no hay conexión, la demostración sigue disponible pero el acceso autenticado requiere verificación.

Todos los datos de las pantallas son ficticios; no hay registro de datos de salud. No utilizar con datos reales: faltan cifrado, permisos de registros, limitación de intentos, auditoría y revisión de seguridad. Un administrador de la publicación y del backend puede modificar el código; esta versión no ofrece privacidad criptográfica frente a él. No contiene archivos Excel ni credenciales.