# 🛡️ STUDENTFLOW 2.0 — Protocolo de Ciberseguridad y Protección contra Bots
**Versión:** 2.0.0  
**Fecha:** 22 de Noviembre, 2026

---

## 1. Principios de Seguridad del Proyecto

1. **Privacidad Primero:** StudentFlow es una aplicación de escritorio/local. No se forzará al usuario a registrarse o entregar datos personales para utilizar la herramienta en su día a día.
2. **Defensa en Profundidad (Defense in Depth):** Toda entrada del usuario, del asistente de IA y de archivos importados es considerada no confiable hasta ser validada y sanitizada.
3. **Secretos Fuera del Cliente:** Ninguna clave privada (API Keys de IA, Secret Keys de Cloudflare Turnstile) residirá jamás en archivos JavaScript entregados al navegador.
4. **Almacenamiento Confiable:** Separación estricta entre metadatos y documentos binarios para evitar saturación de `localStorage` o ataques de agotamiento de recursos (DoS local).

---

## 2. Implementación de Cloudflare Turnstile

### 2.1. ¿Dónde se aplica?
Turnstile se utilizará estratégicamente para mitigar riesgos reales de abuso, sin obstaculizar la experiencia de usuario:
* Formulario de contacto / soporte externo.
* Puntos de entrada expuestos a consumo de cuota de IA generativa (previene que scripts automatizados agoten créditos de APIs costosas).
* Importación masiva de documentos en el servidor de procesamiento OCR.

### 2.2. Arquitectura de Verificación Turnstile

```
[ Cliente Frontend ]
       │
       ├─ 1. Carga widget de Turnstile (Site Key pública únicamente)
       ├─ 2. Usuario completa verificación invisible / interactiva
       ├─ 3. Obtiene token temporal (cf-turnstile-response)
       │
       ▼ (Envía token + payload a endpoint protegido)
[ Backend Proxy Seguro ]
       │
       ├─ 4. Toma Secret Key protegida en variables de entorno (.env)
       ├─ 5. Ejecuta POST https://challenges.cloudflare.com/turnstile/v0/siteverify
       │
       ▼ (Respuesta de Cloudflare)
[ ¿Token Válido? ]
   ├── Sí ──► Ejecuta la operación (Llamada a IA / Procesamiento OCR)
   └── No ──► Retorna HTTP 403 Forbidden ("Verificación de seguridad fallida")
```

---

## 3. Mitigación de Vulnerabilidades Web

### 3.1. Prevención de Cross-Site Scripting (XSS)
* Sanitización forzada de todos los campos de texto (`escapeHTML`) antes de insertarse en plantillas de cadenas.
* Creación programática de elementos DOM (`document.createElement`, `textContent`) en módulos sensibles como el chat de IA y los motores de juegos.
* Política de Seguridad de Contenido (CSP) recomendada para encabezados HTTP:
  ```http
  Content-Security-Policy: default-src 'self'; script-src 'self' https://challenges.cloudflare.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; frame-src https://challenges.cloudflare.com https://www.youtube.com;
  ```

### 3.2. Manejo Seguro de Archivos (Document Intelligence)
* Validación de tipos MIME en cliente y servidor (`application/pdf`, `image/png`, `image/jpeg`).
* Límite estricto de tamaño de archivo (máximo 10 MB para PDFs, 5 MB para imágenes).
* Procesamiento en memoria / canvas local sin almacenamiento de cadenas Base64 masivas en `localStorage`.

### 3.3. Control de Tasa (Rate Limiting)
* En el backend proxy se implementará un limitador de solicitudes por IP (ejemplo: máximo 20 consultas de IA por minuto por usuario) para evitar abusos y denegación de servicio.

