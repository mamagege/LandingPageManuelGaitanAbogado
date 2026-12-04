# Gaitán Cuesta Abogados · Landing page

Sitio web de **Gaitán Cuesta Abogados – Soluciones Jurídicas** (Bogotá, Colombia).
La especificación y el manual de identidad están en [`docs/especificacion-y-manual-de-identidad.md`](docs/especificacion-y-manual-de-identidad.md).

**Tecnología:** [Astro](https://astro.build) (sitio 100 % estático, sin servidor propio) · Netlify (hosting + formularios) · fuentes Inter y Playfair Display alojadas en el propio sitio · íconos Lucide.

## Comandos

```bash
npm install        # instalar dependencias (Node 22)
npm run dev        # servidor local en http://localhost:4321
npm run build      # genera el sitio en dist/
npm run preview    # sirve dist/ para revisarlo
```

## Dónde se cambia cada cosa

| Qué | Dónde |
|---|---|
| Teléfono, WhatsApp, correo, horario, dirección, redes, años de experiencia, tarjeta profesional | `src/config.ts` → `SITE` |
| Servicios, pasos del método, "Por qué elegirme", preguntas frecuentes | `src/config.ts` |
| Mensajes predefinidos de WhatsApp | `src/config.ts` (`WA_DEFAULT_MESSAGE` y `waMessage` de cada servicio) |
| Colores, tipografía, espaciado | `src/styles/global.css` (variables `:root`) |
| Textos de cada sección | `src/components/*.astro` |
| Política de datos | `src/pages/politica-de-datos.astro` |

Los campos pendientes (`yearsExperience`, `professionalCard`, `hours`, `streetAddress`, `sameAs`) están en `null` o vacíos y **no se muestran** hasta que se llenen.

### Foto del abogado
Guardar el retrato como `src/assets/abogado-manuel-gaitan-bogota.jpg` (o `.png` / `.webp`, mínimo 1200 px de ancho, vertical 4:5).
Aparece automáticamente en el hero y en "Quién soy", convertida a AVIF/WebP en varios tamaños. Mientras no exista se muestra un bloque con el monograma (oculto en móvil).

## Despliegue en Netlify

1. En Netlify: **Add new site → Import an existing project → GitHub** y elegir este repositorio. La configuración ya está en `netlify.toml` (`npm run build`, carpeta `dist`).
2. **Formularios:** en *Forms*, activar **Enable form detection** y volver a desplegar. El formulario `contacto` aparecerá ahí.
   Luego en *Forms → Form notifications → Add notification → Email notification* poner `manuelgaitan060@gmail.com`.
3. **Dominio:** *Domain management → Add a domain* (por ejemplo `.com.co` o `.com`). Agregar el dominio raíz y el `www`; Netlify redirige uno al otro y activa HTTPS gratis.
   El dominio principal se usa automáticamente en la URL canónica, el sitemap y las vistas previas (variable `URL` de Netlify). No hay que editar código.
4. **Google Analytics 4 (opcional):** *Site configuration → Environment variables* → `PUBLIC_GA_ID = G-XXXXXXXXXX` y volver a desplegar.
   Eventos que se envían: `whatsapp_click`, `phone_click`, `email_click` (con la ubicación del botón) y `generate_lead` al llegar a `/gracias`. Marcar `generate_lead` y `whatsapp_click` como **eventos clave** en GA4.

## SEO incluido

- `title`, meta description, canonical, `lang="es-CO"`, Open Graph (`public/og-image.jpg`, 1200 × 630).
- Datos estructurados `LegalService` (con catálogo de servicios) y `FAQPage`.
- `sitemap-index.xml` y `robots.txt` generados en cada build. `/gracias` y `/404` llevan `noindex`.
- Después de publicar: verificar el dominio en **Google Search Console** y enviar `https://DOMINIO/sitemap-index.xml`.
- **Perfil de Empresa en Google:** ver sección 9.3 de la especificación. Nombre, dirección y teléfono deben coincidir exactamente con la web.

## Pendientes

- [ ] Foto profesional
- [ ] Años de experiencia y número de tarjeta profesional
- [ ] Horario y dirección (o solo área de servicio)
- [ ] Dominio y conexión en Netlify
- [ ] Revisión de la política de tratamiento de datos por parte del titular
- [ ] Perfil de Empresa en Google, Search Console y GA4
