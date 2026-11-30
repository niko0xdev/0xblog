import React, {useEffect} from 'react';
import {useColorMode} from '@docusaurus/theme-common';
import {readSharedTheme, saveTheme, type Theme} from '../../../styles/theme';

export default function NavbarColorModeToggle() {
  const {colorModeChoice, setColorMode} = useColorMode();

  useEffect(() => {
    const sync = () => {
      const theme = readSharedTheme();
      if (theme) setColorMode(theme === 'system' ? null : theme);
    };
    addEventListener('pageshow', sync);
    addEventListener('focus', sync);
    return () => {
      removeEventListener('pageshow', sync);
      removeEventListener('focus', sync);
    };
  }, [setColorMode]);

  return (
    <select className="nk-theme" aria-label="Colour theme" value={colorModeChoice ?? 'system'}
      onChange={(event) => {
        const next = event.currentTarget.value as Theme;
        saveTheme(next);
        setColorMode(next === 'system' ? null : next);
      }}>
      <option value="system">System</option>
      <option value="light">Light</option>
      <option value="dark">Dark</option>
    </select>
  );
}
