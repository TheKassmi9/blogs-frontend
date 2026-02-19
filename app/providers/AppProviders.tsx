/**
 * Application Providers
 * 
 * WHY SEPARATE PROVIDERS:
 * - Clean separation of concerns
 * - Easy to add/remove providers
 * - Clear provider hierarchy
 * - Better testing
 */

import { ThemeProvider } from '@mui/material/styles';
import { CssBaseline } from '@mui/material';
import { QueryClientProvider } from '@tanstack/react-query';
import { muiTheme } from '../theme/muiTheme'; 
import { queryClient } from '../lib/queryClient'; 

interface AppProvidersProps {
  children: React.ReactNode;
}

export const AppProviders = ({ children }: AppProvidersProps) => {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider theme={muiTheme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </QueryClientProvider>
  );
};
