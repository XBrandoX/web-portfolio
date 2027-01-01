# Portfolio Híbrido

## 1. Resumen del proyecto
Portfolio web personal, escalable y *mobile-first*, concebido inicialmente como un escaparate rápido y cómodo para mostrar fotografía en eventos (p. ej. desde el móvil o vía enlace de Instagram) y evolucionar hacia marca personal.

- **Perfil del autor:** Ingeniero informático trabajando como consultor (CV técnico integrado como sección secundaria/complementaria).
- **Foco principal:** Trabajo artístico fotográfico (paisajes, fauna, *street photography*, *cosplay*, figuras de anime, fotografía *in-game* / *virtual photography*).
- **Estética base:** Minimalista, clara, limpia y de alto aire editorial (estilo galería / cuadrícula tipo Instagram), con un toque diferencial en la navegación inspirada en las pantallas de *Character Build* de juegos gacha (*Genshin Impact*, *Wuthering Waves*, *Arknights: Endfield*).
- **Restricción presupuestaria:** Prioridad absoluta a capas gratuitas, bajo mantenimiento y baja carga operativa.

## 2. Objetivos y público
- **Uso inmediato:** Enseñar portfolio en persona en eventos y compartir desde redes sociales (consumo mayoritario en smartphone).
- **Uso futuro:** Marca personal, captación de colaboraciones/encargos fotográficos específicos y respaldo de perfil técnico/consultoría.
- **Público heterogéneo:** Visitantes casuales, *cosplayers*/clientes que buscan un estilo concreto, comunidades de *gaming*/VP y reclutadores/clientes de consultoría.

## 3. Requisitos funcionales y de contenido
### 3.1 Galería multi-etiqueta (sin jerarquía rígida de carpetas)
- Cada obra/foto es una entidad con **múltiples tags** (ej.: `["japon", "portrait", "cosplay"]`).
- Filtrado combinable y vistas por tag (una misma foto aparece en todas las vistas/búsquedas de sus etiquetas).
- Preparado para crecer a futuro con nuevas tipologías (ej. videografía, ensayos, notas técnicas) sin romper el modelo de datos.

### 3.2 Secciones principales (mapeables al menú estilo *Character Build*)
En lugar de *Skills / Weapon / Constellations*, adaptar los nodos de navegación a:
- **Fotografía / Galería** (núcleo del sitio, filtros por tags, vista detalle/lightbox).
- **Currículum / Perfil Técnico** (trayectoria de ingeniería y consultoría).
- **Sobre mí / 3D Hub** (presentación del modelo 3D anime y contexto).
- **Slots reservados para escalabilidad** (p. ej. Vídeo / Proyectos / Contacto).

### 3.3 Experiencia 3D / Gacha UI en móvil
- El menú estilo *Character Build* debe funcionar como **concepto base incremental** (MVP ligero primero, pulido posterior).
- **Regla de rendimiento móvil:** No bloquear la carga inicial con escenas 3D pesadas. Usar *poster*/imagen estática o *fallback* 2D por defecto en conexiones lentas o dispositivos modestos, y cargar el modelo 3D anime de forma diferida (*lazy*) o en vista dedicada.

### 3.4 Internacionalización (i18n)
Idiomas objetivo desde el diseño de rutas/diccionarios:
- Castellano (`es`)
- Euskera (`eu`)
- Inglés (`en`)
- Japonés (`ja`)
- Chino (`zh`)
- Coreano (`ko`)

*Nota de implementación:* Evitar textos quemados en componentes; usar claves de traducción, *fallback* a `en` y tipografías/fuentes con soporte CJK y diacríticos latinos (incluyendo `ñ`).

### 3.5 Derechos, consentimiento y protección de medios
- **Consentimiento:** Fotografías de personas tomadas en eventos con confirmación previa de los sujetos para difusión en redes. Mantener control interno (p. ej. campo no público en metadata fuente o registro aparte) para gestionar retiradas.
- **Protección técnica realista:**
  - Servir derivados optimizados (WebP/AVIF, tamaños responsivos) en lugar de originales RAW/en bruto.
  - Evaluar marca de agua sutil según serie (especialmente retratos/cosplay).
  - Conservar autoría en metadatos donde el pipeline lo permita, asumiendo que ninguna medida web impide 100% capturas.

## 4. Arquitectura base propuesta
- **Frontend / Sitio estático:** Framework moderno orientado a rendimiento y SEO/compartición (p. ej. Astro o Next.js exportable/SSG), con diseño *mobile-first*.
- **Hosting de app:** GitHub Pages (o alternativa gratuita equivalente si se requiere cabecera/reglas extra).
- **Almacenamiento y entrega de medios (separado de Git):**
  - Repositorio Git: código, configuración i18n, manifiestos/JSON de obras y tags, CV.
  - Servicio externo gratuito con CDN para imágenes y derivados (a validar cuotas vigentes antes de cerrar proveedor).
- **Modelo de datos (conceptual):**
  - `PhotoItem`: `id`, `slug`, `tags[]`, `categoryHint` (opcional), `aspectRatio`, `variants` (thumb, grid, full), `captions` (por idioma), `meta` (fecha, cámara/juego opcional, créditos), `consentVerified` (uso interno/build).
  - `CvSection` / `ModuleSlot`: estructura extensible para futuros módulos (ej. `video`).

## 5. Directrices para agentes de IA y colaboradores
- **No subas binarios pesados al repo** 
- **Respeta el tema claro/minimalista** como base por defecto; el guiño gacha vive en la estructura de navegación, microinteracciones y encuadre del modelo 3D, no en saturar las fotos.
- **Prioriza el *time-to-first-photo*** para poder mostrarlo en móvil (Instagram/eventos).