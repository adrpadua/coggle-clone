import React, { useMemo, useState } from 'react';
import { FluentProvider } from '@fluentui/react-components';

import MindMap from './components/MindMap';
import { mindMapDarkTheme, mindMapLightTheme, ThemeMode } from './theme';

const App: React.FC = () => {
  const [themeMode, setThemeMode] = useState<ThemeMode>('light');

  const theme = useMemo(
    () => (themeMode === 'dark' ? mindMapDarkTheme : mindMapLightTheme),
    [themeMode]
  );

  return (
    <FluentProvider theme={theme} applyStylesToPortals>
      <MindMap themeMode={themeMode} onThemeChange={mode => setThemeMode(mode)} />
    </FluentProvider>
  );
};

export default App;
