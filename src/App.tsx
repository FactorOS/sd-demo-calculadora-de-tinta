import { ErrorBoundary } from './components/ErrorBoundary';
import { Pagina } from './components/Pagina';

export function App() {
  return (
    <ErrorBoundary>
      <Pagina />
    </ErrorBoundary>
  );
}
