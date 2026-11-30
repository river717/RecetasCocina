# Proceso de Vibe Coding

## Herramienta de IA

**ChatGPT** se utilizó como copiloto para definir la estructura, generar componentes, resolver errores de compilación y organizar iteraciones del proyecto. Las decisiones y revisiones finales se hicieron sobre el código resultante.

## Resumen del proyecto

La Mesa es una aplicación de recetas en español, desarrollada con Next.js 16, TypeScript y App Router. Incluye inicio, catálogo, categorías, favoritos, páginas de detalle y un endpoint propio para consultar las recetas.

## Prompts principales

Los prompts se documentan por su intención y alcance, sin transcribirlos literalmente:

1. **Definición y estructura inicial:** crear desde cero una aplicación profesional de recetas con Next.js y TypeScript, instalar las dependencias necesarias y trabajar en la carpeta indicada.
2. **Organización del historial:** registrar el desarrollo en commits pequeños, con mensajes que describan las secciones y correcciones realizadas.
3. **Diseño y navegación:** construir una experiencia visual coherente para el sitio, con navegación, pie de página e interfaz adaptable a móvil y escritorio.
4. **Catálogo y consumo de datos:** crear recetas tipadas, exponerlas mediante un Route Handler y permitir búsqueda y filtros desde componentes cliente.
5. **Funciones de recetas:** añadir páginas de detalle, categorías y favoritos persistidos en el navegador.
6. **Revisión y documentación:** incorporar estados de carga y error, preparar instrucciones de instalación para usuarios y corregir los problemas encontrados durante la compilación.

## Iteraciones realizadas

1. **Base técnica:** se inicializó el proyecto con Next.js 16.4.6, TypeScript, App Router, Tailwind CSS 4 y npm.
2. **Estructura visual:** se añadieron la barra de navegación, el pie de página, las tipografías y los estilos globales responsive.
3. **Inicio:** se creó la portada con una sección destacada y una vista de recetas.
4. **Catálogo y API interna:** se definió el modelo de receta y se implementó `/api/recetas`. El catálogo consume ese endpoint y permite buscar y filtrar.
5. **Páginas de contenido:** se agregaron las rutas de categorías, favoritos y detalle de receta, junto con ingredientes y pasos de preparación.
6. **Persistencia y estados de interfaz:** los favoritos se guardan en `localStorage`; se añadieron indicadores de carga, mensajes de error y una página para rutas inexistentes.
7. **Revisión técnica:** ESLint y la compilación de producción señalaron ajustes de configuración de Tailwind y compatibilidad de iconos. Se corrigieron y se volvió a ejecutar la compilación.
8. **Publicación:** el código y sus commits se subieron al repositorio de GitHub. La URL pública de Vercel se añadió al README después de recibirla.

## Decisiones técnicas

- Se eligió **App Router** para organizar las páginas y el endpoint dentro de `src/app`.
- Las páginas que presentan contenido estable usan **Server Components**; búsqueda, filtros, menú móvil y favoritos usan **Client Components** cuando necesitan estado o eventos del navegador.
- El catálogo se sirve mediante un **Route Handler interno** en `/api/recetas`. Así se cumple el requisito de consumo de API sin depender de una clave externa.
- Los favoritos se guardan en `localStorage`, por lo que no hace falta una cuenta ni una base de datos para esta versión.
- Las recetas están definidas en un catálogo local con tipos de TypeScript. Esto simplifica la demostración y mantiene el endpoint disponible sin configuración adicional.
- Las imágenes se cargan desde Unsplash y su dominio se permite en la configuración de Next.js.
- No se necesitan variables de entorno para ejecutar la aplicación en su estado actual; se incluye `.env.example` como referencia para futuras integraciones.

## Desafíos y soluciones

- **Nombre de la carpeta del proyecto:** el generador de Next.js rechazó `C:\Aplicativo` como nombre de paquete por las mayúsculas. Se inicializó el proyecto en un subdirectorio con un nombre compatible y luego se colocó su contenido en la ruta solicitada.
- **Versión de Node:** nvm estaba instalado, pero inicialmente no había una versión activa. Se activó Node.js 22 LTS, compatible con el proyecto.
- **Configuración de Tailwind 4:** la primera compilación indicó que faltaba configurar el loader de CSS para Turbopack. Se añadió el loader en `next.config.ts` y la compilación posterior terminó correctamente.
- **Icono no disponible:** la versión instalada de Lucide React no exportaba el icono de Instagram solicitado. Se reemplazó por un icono compatible del mismo paquete.
- **Publicación del historial:** el repositorio remoto no tenía referencias iniciales. Se inicializó el historial local con commits por sección y después se publicó la rama `main`.

## Validación y resultado

Se ejecutaron los siguientes comandos, ambos finalizaron correctamente:

```bash
npm run lint
npm run build
```

La compilación generó las páginas estáticas y las rutas de detalle, además del endpoint `/api/recetas`.

- **Repositorio:** https://github.com/river717/RecetasCocina
- **Aplicación desplegada:** https://recetas-cocina-flame.vercel.app/
