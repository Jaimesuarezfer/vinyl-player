# Vinyl Player

## Ejecutar el proyecto

```bash
npm install
npm run dev
```

Se abre en http://localhost:5173/

## Stack

- React + Vite (template react)
- CSS puro para animaciones
- HTML5 Audio (`new Audio()`)
- Estado con `useState` + custom hook `useAudioPlayer`

## Estructura

```
src/
  hooks/useAudioPlayer.js    -- Lógica de audio (tracks, play/pause, seek, auto-avance)
  components/
    Turntable.jsx/.css        -- Visual del tocadiscos (disco girando, aguja)
    Controls.jsx/.css         -- Play/pause, prev, next, barra de progreso
    TrackList.jsx/.css        -- Lista de canciones + subida de archivos (drag & drop)
  App.jsx/.css                -- Layout principal
```

## Node.js

Node v22 instalado en `~/.local/node/bin` (añadido al PATH en `~/.zshrc`).
