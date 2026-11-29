import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './klangwerk_text_to_music_midi_studio.tsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)