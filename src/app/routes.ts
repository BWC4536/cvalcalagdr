import { createBrowserRouter } from 'react-router';
import { Root } from './components/Root';
import { HomePage } from './pages/HomePage';
import { EquiposPage } from './pages/EquiposPage';
import { CalendarioPage } from './pages/CalendarioPage';
import { ElClubPage } from './pages/ElClubPage';
import { InscripcionesPage } from './pages/InscripcionesPage';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Root,
    children: [
      { index: true, Component: HomePage },
      { path: 'equipos', Component: EquiposPage },
      { path: 'calendario', Component: CalendarioPage },
      { path: 'el-club', Component: ElClubPage },
      { path: 'inscripciones', Component: InscripcionesPage },
    ],
  },
]);
