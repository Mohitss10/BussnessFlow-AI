import { useWorkspace } from '../context/WorkspaceContext.jsx';

export function useTheme() {
  const { theme, setThemeMode } = useWorkspace();
  return {
    theme,
    isDark: theme === 'dark',
    setThemeMode,
    toggleTheme: () => setThemeMode(theme === 'dark' ? 'light' : 'dark'),
  };
}
