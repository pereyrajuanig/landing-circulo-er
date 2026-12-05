# Despliegue y recuperación

## Entornos

| Entorno         | Uso                               | Estado                                              |
| --------------- | --------------------------------- | --------------------------------------------------- |
| npm run dev     | Astro local con recarga           | Disponible                                          |
| npm run preview | Salida estática local             | Requiere build                                      |
| GitHub          | Fuente, documentación y controles | Repositorio de portfolio existente                  |
| Vercel          | Hosting previsto de producción    | Revisión publicada en vercel.app; dominio pendiente |
| Sites histórico | Referencia privada de diseño      | Conserva su publicación anterior                    |

## Configuración de Vercel

vercel.json está versionado con framework astro, installCommand npm ci, buildCommand npm run build y outputDirectory dist. Usar Node 24, raíz del repositorio y conectar pereyrajuanig/landing-circulo-er. La salida es estática; no necesita @astrojs/vercel ni funciones Node.

Despliegue autorizado y comprobado el 13/10/2026: [URL de revisión](https://landing-circulo-er.vercel.app/), Production de main con noindex. Proyecto conectado y build aprobado en Node24.x. [Registro y recuperación](vercel-preview.md). Contenido/secciones y dominio institucional pendientes. Sin secretos. Para indexar producción: SITE_URL con el origen HTTPS aprobado y SEO_INDEXABLE=true, solo en entorno de producción. VERCEL_ENV=preview conserva noindex. Ver [SEO](seo.md).

## Primera publicación

1. Aprobar y fusionar la migración mediante PR con quality aprobado.
2. Autorizar la publicación y conectar el repositorio en la cuenta de Vercel correspondiente.
3. Elegir main como rama de producción y verificar los valores de vercel.json y Node 24.
4. Revisar la preview antes de publicar: escritorio, móvil, enlaces y contenido confirmado.
5. Configurar el dominio real. Configurar SITE_URL y SEO_INDEXABLE=true cuando se conozca ese dominio; verificar canonical, metadatos sociales y sitemap generados; no usar la URL privada histórica como dominio de producción.
6. Confirmar el estado del despliegue y comprobar la URL publicada. Registrar commit, dominio y fecha.

Vercel puede producir previews para ramas y PR mediante su integración Git. Una vez conectado, los cambios en la rama de producción pueden disparar despliegues automáticamente. Confirmar ese comportamiento antes de activar la integración; GitHub Actions por sí solo no publica la web.

## Recuperación

En GitHub, revertir la tarea mediante rama y PR sin reescribir historial. En Vercel, restaurar un despliegue anterior o publicar el revert según el flujo autorizado. Verificar la URL y el contenido tras la recuperación.

No hay bases de datos ni migraciones. Cuando se añada un CMS, recuperar un build no revertirá los registros editoriales.

## Referencia de Sites

.openai/hosting.json conserva appgprj_6ac91d0b16288191855648c8ff952d2b. No cambiar su audiencia privada ni crear otro Site. La fuente visual anterior conserva el commit de origen Sites 648e72f7daca19a45c00ae5fc82427d385cce449. La migración local no sincroniza ni despliega en Sites.

Referencias: [Astro estático en Vercel](https://docs.astro.build/en/guides/deploy/vercel/), [integración Git de Vercel](https://vercel.com/docs/git), [configuración de build](https://vercel.com/docs/builds/configure-a-build).

## Headers y privacidad pendientes de hosting

vercel.json prepara headers y CSP Report-Only. Antes de exigir CSP, revisar preview real y scripts del proveedor; portada, recursos y404 deben servir los headers esperados. Astro preview no aplica server.headers a fallback404; no usarlo como verificación de Vercel. HTTPS/certificado/redirecciones y HSTS dependen del dominio. Revisar cookies/logs del hosting y acuerdo institucional de privacidad. Detalles: [seguridad](security-privacy.md).

## Publicación del portal aprobado · 02/11/2026

El usuario autorizó preparar el PR #14 y publicar la versión aprobada. Main despliega automáticamente en Vercel después de quality; comprobar el commit y el estado del despliegue antes de informarlo como publicado. Se retiraron el comparador y /diseno-anterior/. Dominio confirmado: circulopoliciaer.com.ar en NIC Argentina; DNS, HTTPS y SEO de ese dominio pendientes de configuración. Mantener noindex durante esa transición.

## Auditoría de dependencias

El control `quality` ejecuta `scripts/audit-dependencies.mjs` en el sitio y en el Studio y bloquea cualquier aviso alto o crítico, además de los errores al consultar el registro. No hay excepciones activas: la excepción temporal de `picomatch` GHSA-fc5q-39xc-vjpf venció el 1 de diciembre de 2026 y se retiró el 4 de diciembre de 2026, con el aviso retirado en GitHub Advisory y ambos lockfiles en versiones corregidas (picomatch 2.3.2 y 4.0.7).

El Studio fija `ws` 8.23.0 mediante un override acotado a `@module-federation/dts-plugin`, que trae `ws` 8.21.3 exacto (afectado por GHSA-37g9-w4hg-h9qr). Es la versión corregida más baja de la misma mayor; no se actualizó `sanity`. Retirar el override cuando `@module-federation/dts-plugin` traiga por sí mismo una versión corregida.

El Studio también fija `tar` 8.1.3 mediante un override acotado a `skills`, paquete que llega por `@sanity/cli` y pide `tar ^7.5.22`. No existe una versión 7.x corregida para los avisos de tar (GHSA-25mm-r35j-6hgm y relacionados, `<8.0.0`), y `skills` 1.10.1 era la última publicada al 5 de diciembre de 2026. Se usa la misma 8.1.3 que el resto de la CLI, de modo que queda una sola copia. `skills` usa tar únicamente para extraer los archivos `.tar.gz` de skills descargados por URL (`sanity init` y configuración de MCP); no forma parte del Studio publicado. Verificación local con `installSkills`: un archivo válido servido desde `127.0.0.1` se instaló completo y una entrada con `../` fue rechazada con `SKILLS_ARCHIVE_UNSAFE_PATH`. Retirar el override cuando `skills` declare tar 8.
