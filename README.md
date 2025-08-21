# React + Bootstrap Dashboard (Vite)

Dashboard minimalista hecho con **React 18**, **Vite** y **Bootstrap 5**. Listo para deploy en **Vercel**.

## Requisitos
- Node.js 18+
- npm o pnpm

## Desarrollo local
```bash
npm install
npm run dev
```
Abrir: http://localhost:5173

## Build de producción
```bash
npm run build
npm run preview
```

## Deploy en Vercel
1. Crea un repo en GitHub (opcional).
2. En https://vercel.com/new, importa el repo o **"Add New → Project"**.
3. Framework: **Vite** (detectado automáticamente).
4. Build command: `npm run build` · Output: `dist`.
5. Deploy.

> _No necesitas `vercel.json`, pero si lo prefieres, usa el de abajo._

### vercel.json (opcional)
```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "framework": "vite"
}
```

## Personalización rápida
- Edita los datos de ejemplo en `src/components/Dashboard.jsx`.
- Cambia el título en `index.html`.
- Agrega componentes o rutas según necesites.