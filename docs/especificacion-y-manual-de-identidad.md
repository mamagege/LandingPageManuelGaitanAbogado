# Gaitán Cuesta Abogados – Soluciones Jurídicas
## Especificación de landing page y manual de identidad

Versión 1.0 · Diciembre 2026
Responsable: Manuel Guillermo Gaitán Cuesta
Despliegue previsto: Netlify · Posicionamiento: SEO local con Google Search Console y Perfil de Empresa en Google (Google Business Profile)

> Nota: los valores de color hexadecimales, tipografías y medidas son una propuesta basada en la paleta de la marca, anaranjado y azul oscuro. Ajustar si ya existe un logo con códigos definidos.

---

## 1. Resumen de la marca

| Elemento | Definición |
|---|---|
| Nombre legal | Gaitán Cuesta Abogados y Asociados |
| Nombre comercial | Gaitán Cuesta Abogados |
| Descriptor | Soluciones Jurídicas |
| Titular | Manuel Guillermo Gaitán Cuesta, abogado litigante |
| Sede | Bogotá, Colombia |
| Cobertura | Nacional, presencial y virtual |
| Áreas | Familia y sucesiones · Asesoría empresarial y laboral · Litigio civil y defensa de derechos |
| Contacto | 321 253 4242 · manuelgaitan060@gmail.com |

### Propuesta de valor
Soluciones jurídicas claras para su familia y su empresa, con atención directa del abogado que lleva el caso.

### Personalidad de marca
- **Confiable:** serio, preciso, sin promesas exageradas.
- **Cercano:** explica en lenguaje sencillo, trato humano.
- **Resolutivo:** orientado a soluciones y a cerrar procesos.
- **Transparente:** honorarios y alcance por escrito desde el inicio.

### Tono de voz
- Trato de **usted**, primera persona del singular: "le explico", "llevo su caso".
- Frases cortas y directas. Evitar tecnicismos sin explicación.
- No prometer resultados de procesos. Hablar de acompañamiento, claridad y estrategia.
- Sin emojis, sin signos de exclamación repetidos.

| Sí decir | No decir |
|---|---|
| "Le explico sus opciones con claridad" | "Ganamos todos los casos" |
| "Llevo su caso personalmente" | "El mejor abogado de Colombia" |
| "Propuesta de honorarios por escrito" | "Consulta 100% gratis garantizada" |

---

## 2. Paleta de colores

### Colores principales

| Rol | Nombre | HEX | RGB | Uso |
|---|---|---|---|---|
| Primario | Azul Jurídico | `#0F2340` | 15, 35, 64 | Fondos de hero y footer, títulos, navegación |
| Acento | Naranja Gaitán | `#E8731A` | 232, 115, 26 | Botones, enlaces, íconos, subrayados |

### Colores de apoyo

| Rol | Nombre | HEX | Uso |
|---|---|---|---|
| Azul medio | Azul Toga | `#1E3A5F` | Tarjetas sobre fondo oscuro, hover de navegación |
| Naranja oscuro | Naranja Hover | `#C75F10` | Estado hover y activo de botones |
| Naranja claro | Naranja Suave | `#FDF1E7` | Fondos de secciones destacadas, badges |
| Fondo | Blanco Papel | `#FFFFFF` | Fondo general |
| Fondo alterno | Gris Expediente | `#F5F6F8` | Secciones alternas |
| Texto principal | Grafito | `#1F2933` | Párrafos |
| Texto secundario | Gris Medio | `#5B6573` | Subtítulos, notas, metadatos |
| Bordes | Gris Línea | `#E1E4E8` | Divisores, bordes de tarjetas |

### Proporción de uso
- 60 % blancos y grises claros
- 30 % azul jurídico
- 10 % naranja, solo para acciones y acentos

### Reglas de contraste
- Texto blanco sobre `#0F2340`: contraste AAA.
- Texto blanco sobre `#E8731A` en botones: usar peso 600 y tamaño mínimo 16 px. Para texto pequeño sobre naranja usar `#0F2340`.
- Nunca poner texto naranja sobre fondo azul en párrafos largos; solo en palabras destacadas o íconos.

### Variables CSS

```css
:root {
  --color-primary: #0F2340;
  --color-primary-700: #1E3A5F;
  --color-accent: #E8731A;
  --color-accent-hover: #C75F10;
  --color-accent-soft: #FDF1E7;
  --color-bg: #FFFFFF;
  --color-bg-alt: #F5F6F8;
  --color-text: #1F2933;
  --color-text-muted: #5B6573;
  --color-border: #E1E4E8;
}
```

---

## 3. Tipografía

| Uso | Fuente | Pesos | Alternativa |
|---|---|---|---|
| Títulos | **Playfair Display** | 600, 700 | Georgia, serif |
| Texto y UI | **Inter** | 400, 500, 600 | Arial, sans-serif |

La serif en títulos transmite tradición jurídica; la sans-serif en el cuerpo da legibilidad y modernidad.

### Escala tipográfica

| Estilo | Escritorio | Móvil | Peso | Interlineado |
|---|---|---|---|---|
| H1 Hero | 56 px | 36 px | 700 | 1.1 |
| H2 Sección | 40 px | 30 px | 700 | 1.2 |
| H3 Tarjeta | 24 px | 20 px | 600 | 1.3 |
| Subtítulo | 20 px | 18 px | 400 | 1.5 |
| Cuerpo | 17 px | 16 px | 400 | 1.6 |
| Pequeño | 14 px | 14 px | 400 | 1.5 |
| Etiqueta / Overline | 13 px, mayúsculas, espaciado 0.08em | 12 px | 600 | 1.4 |
| Botón | 16 px | 16 px | 600 | 1 |

```css
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Playfair+Display:wght@600;700&display=swap');

--font-heading: 'Playfair Display', Georgia, serif;
--font-body: 'Inter', Arial, sans-serif;
```

---

## 4. Logotipo

### Composición
- **Símbolo:** monograma "GC" o balanza estilizada en naranja.
- **Nombre:** "GAITÁN CUESTA" en Playfair Display 700, azul jurídico.
- **Descriptor:** "ABOGADOS · SOLUCIONES JURÍDICAS" en Inter 500, mayúsculas, espaciado amplio.

### Versiones
| Versión | Uso |
|---|---|
| Horizontal a color | Header de la web, documentos con membrete |
| Vertical a color | Redes sociales, tarjetas de presentación |
| Negativo blanco y naranja | Sobre fondos azul jurídico |
| Monocromático | Sellos, impresión en un color |
| Favicon / ícono | Solo el monograma, 32 × 32 y 180 × 180 px |

### Reglas
- Área de protección: altura de la letra "G" en todos los lados.
- Tamaño mínimo: 120 px de ancho en pantalla, 30 mm en impresión.
- No deformar, no rotar, no cambiar colores, no aplicar sombras ni degradados, no colocar sobre fotos sin capa oscura.

---

## 5. Espaciado, retícula y tamaños

### Sistema de espaciado, base 8 px
`4 · 8 · 16 · 24 · 32 · 48 · 64 · 96 · 128`

| Elemento | Valor |
|---|---|
| Ancho máximo del contenido | 1200 px |
| Ancho máximo de texto corrido | 720 px |
| Padding vertical de sección | 96 px escritorio · 64 px móvil |
| Padding lateral | 24 px móvil · 32 px tablet · auto centrado en escritorio |
| Columnas | 12 escritorio · 8 tablet · 4 móvil |
| Gutter | 24 px |

### Breakpoints
| Nombre | Ancho |
|---|---|
| Móvil | hasta 639 px |
| Tablet | 640 – 1023 px |
| Escritorio | 1024 – 1439 px |
| Grande | desde 1440 px |

### Bordes, radios y sombras
| Token | Valor | Uso |
|---|---|---|
| `--radius-sm` | 6 px | Inputs, badges |
| `--radius-md` | 12 px | Tarjetas |
| `--radius-lg` | 20 px | Imágenes destacadas |
| `--shadow-card` | `0 4px 16px rgba(15,35,64,0.08)` | Tarjetas en reposo |
| `--shadow-hover` | `0 8px 28px rgba(15,35,64,0.14)` | Tarjetas en hover |

---

## 6. Componentes

### Botones
| Tipo | Estilo | Tamaño |
|---|---|---|
| Primario | Fondo naranja, texto blanco, hover `#C75F10` | Alto 52 px, padding 16 × 32 px, radio 8 px |
| Secundario | Borde 2 px blanco o azul, fondo transparente | Alto 52 px |
| WhatsApp flotante | Círculo naranja o verde WhatsApp, ícono blanco | 60 × 60 px, esquina inferior derecha, 24 px de margen |

### Tarjetas de servicio
- Fondo blanco, borde `#E1E4E8`, radio 12 px, padding 32 px.
- Ícono lineal naranja de 40 px arriba.
- Título H3 en azul, lista de servicios en texto cuerpo.
- Hover: sube 4 px y aplica `--shadow-hover`, borde superior naranja de 3 px.

### Iconografía
- Estilo lineal, trazo 1.5–2 px, esquinas redondeadas. Librería sugerida: Lucide.
- Íconos por área: familia → `users`, sucesiones → `scroll-text`, empresa → `briefcase`, marca → `badge-check`, litigio → `scale`, contacto → `phone`, `mail`, `message-circle`.

### Fotografía
- Retrato profesional del abogado: luz natural, fondo neutro o de oficina, traje oscuro, mirada cálida.
- Imágenes de apoyo: documentos, escritorio, Bogotá, manos firmando. Tonos fríos con algún acento cálido.
- Evitar fotos de banco genéricas con martillos de juez estadounidenses o balanzas doradas exageradas.
- Sobre fotos con texto: capa `rgba(15,35,64,0.75)`.

---

## 7. Arquitectura del sitio

### Fase 1: landing de una página
Navegación por anclas:

`Inicio · Quién soy · Servicios · Cómo trabajo · Preguntas · Contacto`

### Fase 2: páginas internas opcionales
| Página | URL sugerida | Contenido |
|---|---|---|
| Inicio | `/` | Landing completa |
| Derecho de familia | `/familia` | Sucesiones, divorcios, alimentos, medidas de protección |
| Sucesiones | `/sucesiones` | Notarial vs judicial, requisitos, documentos |
| Empresas | `/empresas` | RIT, contratos, marcas, Cámara de Comercio |
| Contacto | `/contacto` | Formulario, WhatsApp, correo |
| Política de datos | `/politica-de-datos` | Tratamiento de datos personales, Ley 1581 de 2012 |

---

## 8. Secciones de la landing con copy y especificación

### 8.0 Header fijo
- Alto 80 px escritorio, 64 px móvil. Fondo blanco con sombra suave al hacer scroll.
- Izquierda: logo horizontal. Derecha: menú de anclas y botón primario "Agende su consulta".
- Móvil: menú hamburguesa, panel lateral azul jurídico.

### 8.1 Hero
**Fondo:** azul jurídico `#0F2340`, con foto del abogado a la derecha o fondo con capa oscura.
**Alto:** 90 vh escritorio, auto en móvil. Layout 7/5 columnas.

- **Overline:** ABOGADO LITIGANTE · BOGOTÁ
- **H1:** Soluciones jurídicas claras para su familia y su empresa
- **Subtítulo:** Soy Manuel Guillermo Gaitán Cuesta, abogado litigante en Bogotá. Acompaño procesos de familia, sucesiones y asesoría empresarial de principio a fin, con atención directa y en todo el país.
- **Botón primario:** Agende su consulta
- **Botón secundario:** Escríbame por WhatsApp
- **Franja de confianza debajo:** Atención directa · Cobertura nacional · Propuesta por escrito

### 8.2 Quién soy
**Fondo:** blanco. Layout 5/7: foto a la izquierda, texto a la derecha.

- **Overline:** QUIÉN SOY
- **H2:** Un abogado que le habla claro
- **Texto:**
  Soy abogado litigante con experiencia en derecho de familia, civil, empresarial y en derecho público. He trabajado tanto con personas y familias como con empresas y entidades del Estado. Eso me permite ver cada caso desde todos los ángulos: el humano, el procesal y el estratégico.

  Mi forma de ejercer es sencilla: le explico su situación en palabras claras, le digo qué se puede lograr y qué no, y llevo su caso personalmente.
- **Dato pendiente:** años de experiencia y número de tarjeta profesional.

### 8.3 Servicios
**Fondo:** gris expediente `#F5F6F8`. Tres tarjetas en fila escritorio, una por fila en móvil.

- **Overline:** SERVICIOS
- **H2:** ¿En qué le puedo ayudar?

**Tarjeta 1 · Derecho de familia**
- Sucesiones por notaría y por vía judicial
- Divorcios y liquidación de sociedad conyugal
- Procesos de alimentos y ejecutivos de alimentos
- Medidas de protección ante Comisaría de Familia
- Planeación patrimonial

**Tarjeta 2 · Asesoría empresarial y laboral**
- Elaboración y actualización del Reglamento Interno de Trabajo
- Revisión y redacción de contratos
- Registro de marca ante la Superintendencia de Industria y Comercio
- Trámites ante Cámara de Comercio, como la adjudicación de cuotas sociales por sucesión

**Tarjeta 3 · Litigio civil y defensa de derechos**
- Defensa en procesos ejecutivos por títulos valores
- Derechos de petición y acciones de tutela
- Conciliaciones extrajudiciales
- Trámites ante entidades públicas y autoridades ambientales

Cada tarjeta termina con enlace naranja: "Consultar este servicio →"

### 8.4 Cómo trabajo
**Fondo:** blanco. Línea de tiempo horizontal en escritorio, vertical en móvil. Números en círculos naranjas de 48 px.

- **Overline:** MÉTODO
- **H2:** Así llevamos su caso

1. **Escucho su caso.** En una primera conversación reviso su situación y sus documentos.
2. **Le doy un diagnóstico honesto.** Le explico las opciones, los tiempos estimados y los riesgos.
3. **Le presento una propuesta clara.** Honorarios y alcance por escrito, sin costos ocultos.
4. **Llevo el proceso.** Me encargo de los escritos, las radicaciones, las audiencias y el seguimiento.
5. **Lo mantengo informado.** Usted sabe en qué va su caso en cada etapa.

### 8.5 Por qué elegirme
**Fondo:** azul jurídico. Cuatro columnas con ícono naranja y texto blanco.

- **H2:** Por qué elegirme
- **Atención directa:** usted habla con el abogado que lleva su caso, no con intermediarios.
- **Visión integral:** experiencia en lo privado y en lo público.
- **Cobertura nacional:** atiendo casos en Bogotá y en otras ciudades del país.
- **Claridad desde el inicio:** propuestas por escrito y comunicación constante.

### 8.6 Testimonios, opcional
Solo con opiniones reales y autorización escrita del cliente. No publicar nombres de clientes ni detalles de procesos sin consentimiento.

### 8.7 Preguntas frecuentes
**Fondo:** gris expediente. Acordeón, ancho máximo 800 px.

- **H2:** Preguntas frecuentes
- **¿La sucesión se puede hacer por notaría?**
  Sí, siempre que todos los herederos estén de acuerdo. Si no hay acuerdo, se tramita por vía judicial.
- **¿Atiende casos fuera de Bogotá?**
  Sí. Presto servicios a nivel nacional, presencial o virtualmente según el caso.
- **¿Cómo se fijan los honorarios?**
  Después de revisar su caso le envío una propuesta escrita con el alcance del servicio y el valor.

### 8.8 Contacto / CTA final
**Fondo:** naranja suave `#FDF1E7` o azul jurídico. Layout 6/6: texto y datos a la izquierda, formulario a la derecha.

- **H2:** ¿Tiene una sucesión pendiente, un proceso de alimentos o necesita asesoría para su empresa?
- **Texto:** Cuénteme su caso. La primera orientación le ayudará a saber qué camino tomar.
- **Celular / WhatsApp:** 321 253 4242
- **Correo:** manuelgaitan060@gmail.com
- **Formulario:** Nombre · Teléfono · Correo · Tipo de caso (Familia / Sucesión / Empresa / Otro) · Mensaje breve · Casilla de autorización de tratamiento de datos
- **Botón:** Quiero agendar una consulta

### 8.9 Footer
**Fondo:** azul jurídico, texto blanco al 80 %.
- Logo negativo
- Gaitán Cuesta Abogados y Asociados · Soluciones Jurídicas · Bogotá, Colombia
- Enlaces: Servicios · Contacto · Política de tratamiento de datos
- © 2026 Gaitán Cuesta Abogados. Todos los derechos reservados.

---

## 9. SEO en Google

### 9.1 SEO en la página

| Campo | Contenido |
|---|---|
| Title | Gaitán Cuesta Abogados · Abogado de familia y sucesiones en Bogotá |
| Meta description | Abogado litigante en Bogotá. Sucesiones, divorcios, alimentos y asesoría empresarial con atención directa y cobertura nacional. |
| Palabras clave objetivo | abogado de familia Bogotá, sucesión notarial Bogotá, abogado sucesiones, divorcio Bogotá, proceso de alimentos, reglamento interno de trabajo, registro de marca SIC |
| H1 único | Solo uno por página, con "abogado" y "Bogotá" cerca del inicio cuando sea posible |
| URL canónica | `<link rel="canonical" href="https://DOMINIO/">` |
| Open Graph | Imagen 1200 × 630 px con logo y titular sobre fondo azul |
| Idioma | `lang="es-CO"` |
| Imágenes | Nombre de archivo descriptivo, por ejemplo `abogado-manuel-gaitan-bogota.webp`, y texto alternativo |
| Archivos | `sitemap.xml` y `robots.txt` en la raíz |

### 9.2 Datos estructurados Schema.org
Insertar en el `<head>` de la página de inicio. Reemplazar DOMINIO y la dirección cuando estén definidos.

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "LegalService",
  "name": "Gaitán Cuesta Abogados",
  "alternateName": "Gaitán Cuesta Abogados y Asociados",
  "description": "Abogado litigante en Bogotá: sucesiones, derecho de familia y asesoría empresarial.",
  "url": "https://DOMINIO/",
  "logo": "https://DOMINIO/logo.png",
  "image": "https://DOMINIO/og-image.jpg",
  "telephone": "+57 321 253 4242",
  "email": "manuelgaitan060@gmail.com",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Bogotá",
    "addressRegion": "Bogotá D.C.",
    "addressCountry": "CO"
  },
  "areaServed": "CO",
  "founder": {
    "@type": "Person",
    "name": "Manuel Guillermo Gaitán Cuesta",
    "jobTitle": "Abogado litigante"
  },
  "sameAs": ["URL_PERFIL_GOOGLE", "URL_REDES"]
}
</script>
```

### 9.3 Perfil de Empresa en Google (Google Business Profile)

| Campo | Contenido sugerido |
|---|---|
| Nombre | Gaitán Cuesta Abogados. Usar el nombre real del negocio, sin agregar palabras clave como "mejor abogado Bogotá", porque Google puede suspender el perfil |
| Categoría principal | Abogado de familia |
| Categorías secundarias | Abogado · Abogado de sucesiones y testamentos · Abogado laboral · Abogado de empresas, según las disponibles en la plataforma |
| Ubicación | Si atiende en oficina: dirección visible. Si atiende solo a domicilio o virtual: ocultar dirección y definir área de servicio, por ejemplo Bogotá y Colombia |
| Teléfono | 321 253 4242, el mismo de la web |
| Sitio web | Dominio en Netlify, idealmente con parámetros UTM, por ejemplo `?utm_source=google&utm_medium=gbp` |
| Horario | Definir, por ejemplo lunes a viernes de 8:00 a. m. a 6:00 p. m. |
| Descripción, hasta 750 caracteres | Gaitán Cuesta Abogados es la firma del abogado litigante Manuel Guillermo Gaitán Cuesta, en Bogotá. Acompañamos sucesiones notariales y judiciales, divorcios, procesos de alimentos y medidas de protección, además de asesoría empresarial y laboral: reglamento interno de trabajo, contratos y registro de marca ante la SIC. Atención directa del abogado, propuesta de honorarios por escrito y cobertura en todo el país, presencial o virtual. |
| Servicios | Cargar cada servicio de la sección 8.3 por separado, con descripción corta |
| Fotos | Logo, portada 1024 × 576 px aprox., retrato del abogado, oficina si aplica. Subir fotos nuevas con regularidad |
| Publicaciones | 2 a 4 al mes: guías cortas, por ejemplo "¿Sucesión por notaría o por juzgado?", con botón "Llamar" o "Más información" |
| Preguntas y respuestas | Cargar las preguntas frecuentes de la sección 8.7 |
| Reseñas | Pedirlas a clientes reales después de terminar el caso; responder todas con respeto y sin revelar datos del proceso. No ofrecer nada a cambio de reseñas |
| Verificación | Google indica el método al crear el perfil: video, llamada, correo u otro. Completarla antes de esperar visibilidad |

### 9.4 Consistencia NAP
El **N**ombre, la dirección y el teléfono deben estar escritos exactamente igual en la web, el Perfil de Empresa, redes sociales y directorios. Cualquier diferencia debilita el posicionamiento local.

### 9.5 Herramientas de Google
1. **Google Search Console:** verificar el dominio, enviar `sitemap.xml` y revisar indexación.
2. **Google Analytics 4:** medir visitas, clics en WhatsApp y envíos del formulario como conversiones.
3. **Perfil de Empresa en Google:** revisar mensualmente búsquedas, llamadas y clics al sitio.

### 9.6 Contenido para crecer en Google, fase 2
Páginas o artículos que responden búsquedas reales:
- Cómo hacer una sucesión por notaría en Colombia
- Qué documentos necesito para una sucesión
- Cuánto tiempo tarda un proceso de alimentos
- Qué es el reglamento interno de trabajo y quién debe tenerlo
- Cómo registrar una marca ante la SIC

Cada artículo debe citar la norma aplicable y terminar con un llamado a la consulta.

---

## 10. Requisitos técnicos y legales

- Sitio responsive, con carga menor a 2.5 s en móvil.
- Imágenes en WebP, retrato en máximo 1600 px de ancho.
- Accesibilidad: contraste AA mínimo, textos alternativos, foco visible en botones.
- Enlace de WhatsApp: `https://wa.me/573212534242`
- Política de tratamiento de datos personales conforme a la Ley 1581 de 2012 y autorización expresa en el formulario.
- Publicidad profesional conforme al Código Disciplinario del Abogado, Ley 1123 de 2007: sin promesas de resultados ni comparaciones con otros colegas.

### Despliegue en Netlify
- Sitio estático, HTML/CSS/JS o un generador como Astro, conectado a un repositorio de GitHub para despliegue automático en cada cambio.
- **Dominio propio:** comprar el dominio, por ejemplo `.com.co` o `.com`, y apuntarlo a Netlify desde *Domain management*. Activar HTTPS con el certificado gratuito de Netlify.
- **Formulario de contacto con Netlify Forms:** agregar el atributo al formulario para recibir los mensajes sin servidor propio y activar la notificación por correo a manuelgaitan060@gmail.com.

```html
<form name="contacto" method="POST" data-netlify="true" netlify-honeypot="bot-field">
  <input type="hidden" name="form-name" value="contacto">
  <p hidden><label>No llenar: <input name="bot-field"></label></p>
  <!-- campos: nombre, telefono, correo, tipo_caso, mensaje, autorizacion_datos -->
</form>
```

- Página de agradecimiento `/gracias` después del envío, útil para medir conversiones en Google Analytics.
- Redirección de `www` al dominio principal, o al revés, para no duplicar el sitio en Google.

---

## 11. Aplicaciones de marca fuera de la web

| Pieza | Formato | Indicaciones |
|---|---|---|
| Membrete Word | Carta 21.6 × 27.9 cm | Logo arriba izquierda, línea naranja de 2 pt, datos de contacto en pie de página |
| Tarjeta de presentación | 9 × 5 cm | Frente azul con logo negativo; reverso blanco con datos |
| Firma de correo | 600 px de ancho | Nombre en azul, cargo en gris, línea naranja, teléfono y correo |
| Foto de perfil redes | 1080 × 1080 px | Monograma sobre azul o retrato con borde naranja |
| Post redes | 1080 × 1350 px | Titular Playfair blanco sobre azul, acento naranja |

---

## 12. Pendientes por confirmar

- [ ] Códigos de color exactos si ya existe logo
- [ ] Años de experiencia y número de tarjeta profesional
- [ ] Foto profesional del abogado
- [ ] Mencionar o no la experiencia en derecho público
- [ ] Dominio definitivo y conexión a Netlify
- [ ] Dirección física de atención o solo área de servicio, para el Perfil de Empresa
- [ ] Horario de atención
- [ ] Creación y verificación del Perfil de Empresa en Google
- [ ] Alta en Google Search Console y Google Analytics 4
- [ ] Testimonios reales con autorización
