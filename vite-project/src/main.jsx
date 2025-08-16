import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import Home from './pages/home';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Home />
  </StrictMode>
)

// (a maioria das coisas feitas aqui sao so para organizar o projeto como o import './index.css';
// import Home from './pages/home';
// os dois foram colocados apenas para linkar com a pages home apenas uma maneira de deixar mais bonito.)