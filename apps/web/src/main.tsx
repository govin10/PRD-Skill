import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { AppDataProvider } from './state/appData';
import { FlowProvider } from './state/flow';
import { NavigationProvider } from './state/navigation';
import './styles/tokens.css';
import './styles/app.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AppDataProvider>
      <NavigationProvider>
        <FlowProvider>
          <App />
        </FlowProvider>
      </NavigationProvider>
    </AppDataProvider>
  </StrictMode>
);
