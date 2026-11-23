import { render } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../App';
import type { AppData } from '../domain/types';
import { timing } from '../services/transferService';
import { createInitialData } from '../services/seed';
import { AppDataProvider } from '../state/appData';
import { FlowProvider } from '../state/flow';
import { NavigationProvider } from '../state/navigation';

/** Mempercepat simulasi agar pengujian cepat namun tetap melewati jalur asinkron yang sama. */
export function fastTiming() {
  Object.assign(timing, { submitMs: 0, waitMs: 0, checkMs: 0, toastMs: 50 });
}

export function renderApp(initial: AppData = createInitialData()) {
  fastTiming();
  const user = userEvent.setup();
  const utils = render(
    <AppDataProvider initial={initial}>
      <NavigationProvider>
        <FlowProvider>
          <App />
        </FlowProvider>
      </NavigationProvider>
    </AppDataProvider>
  );
  return { user, ...utils };
}
