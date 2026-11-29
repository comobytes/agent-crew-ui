import { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { styled } from 'styled-components';
import { UIProvider, type ThemeMode } from '../src/index';
import { Gallery } from './Gallery';
import '@fontsource/jetbrains-mono/400.css';
import '@fontsource/jetbrains-mono/700.css';
import '@fontsource/jetbrains-mono/800.css';

const App = () => {
  const initial: ThemeMode = new URLSearchParams(location.search).get('theme') === 'light' ? 'light' : 'dark';
  const [mode, setMode] = useState<ThemeMode>(initial);
  return (
    <UIProvider mode={mode}>
      <Main>
        <Gallery mode={mode} onMode={setMode} />
      </Main>
    </UIProvider>
  );
};

const Main = styled.main`
  max-width: 1440px;
  margin: 0 auto;
  padding: 18px;
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

createRoot(document.getElementById('root')!).render(<App />);
