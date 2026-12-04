# Pulso Abierto

Aplicación web desarrollada con React y TypeScript para consultar cotizaciones de criptomonedas (Bitcoin, Ethereum y Solana), filtrar y ordenar resultados, navegar a la vista de detalle y administrar favoritos persistentes en el navegador.

## Tecnologías principales

- React y TypeScript
- Vite
- Zustand (gestión de estado global y persistencia en `localStorage`)
- React Router
- Zod (validación de datos)
- Vitest y Testing Library (pruebas automatizadas)

## Verificación final

- **Pruebas ejecutadas:** `npm run test:run` — ejecutadas y aprobadas sin fallos.
- **Build generado correctamente:** Sí (`npm run build` completado sin errores tras excluir archivos de prueba en `tsconfig.app.json`).
- **Preview comprobado:** Sí (`npm run preview` revisado en local sin errores bloqueantes en consola).
- **Despliegue realizado:** Sí, publicado en Vercel desde el repositorio de GitHub y comprobado en la URL pública (consulta de datos, favoritos persistentes tras recargar y recarga directa en ruta de detalle sin error 404).
- **Fecha de verificación:** 04/12/2026

## Despliegue

- **Repositorio en GitHub:** https://github.com/VicenteBeroiza/pulso-abierto
- **Proyecto en Vercel:** https://vercel.com/vicente-beroiza/pulso-abierto-tk6d
- **Aplicación en vivo (Vercel):** https://pulso-abierto-tk6d.vercel.app

## Instalación

```bash
npm install