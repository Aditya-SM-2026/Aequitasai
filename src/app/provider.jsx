import ErrorBoundary from '../components/ui/error-boundary';
import SkipLink from '../components/ui/skip-link';
import SmoothScroll from '../components/ui/smooth-scroll';
import { ThemeProvider } from './theme';

export function AppProvider({ children }) {
  return (
    <ErrorBoundary>
      <ThemeProvider>
        <SkipLink />
        <SmoothScroll />
        {children}
      </ThemeProvider>
    </ErrorBoundary>
  );
}
