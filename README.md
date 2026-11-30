# La Mesa · Recetas para disfrutar

Aplicación web de recetas creada con Next.js 16, TypeScript y App Router. Permite descubrir recetas, buscarlas por nombre o categoría, consultar ingredientes y preparación, y guardar favoritas en el navegador.

## Requisitos

- Node.js 22 o superior
- npm 10 o superior

## Instalación

```bash
git clone https://github.com/river717/RecetasCocina.git
cd RecetasCocina
npm install
```

## Configuración

La aplicación no necesita claves ni variables de entorno para ejecutarse. Si se requiere personalizar una configuración local, copia `.env.example` como `.env.local` y completa las variables documentadas allí.

## Uso

Inicia el servidor de desarrollo:

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000). Para crear y servir la versión de producción localmente:

```bash
npm run build
npm run start
```

## Funcionalidades

- Inicio con recetas destacadas.
- Catálogo con búsqueda y filtros por categoría.
- Página de detalle con ingredientes, porciones y preparación.
- Colección de favoritos guardada en el navegador.
- API JSON en `/api/recetas`.
- Vistas adaptables a dispositivos móviles y escritorio.

## Despliegue

Despliegue público en Vercel: [https://recetas-cocina-flame.vercel.app/](https://recetas-cocina-flame.vercel.app/)

## Tecnologías

Next.js 16 · React 19 · TypeScript · Tailwind CSS 4 · Lucide React

