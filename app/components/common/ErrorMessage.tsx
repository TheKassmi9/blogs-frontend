/**
 * Error Message Component
 * Reusable error display component
 */

import { Alert, AlertTitle, Box } from '@mui/material';

interface ErrorMessageProps {
  title?: string;
  message: string;
  onRetry?: () => void;
}

export const ErrorMessage = ({
  title = 'Error',
  message,
}: ErrorMessageProps) => {
  return (
    <Box py={3}>
      <Alert severity="error">
        <AlertTitle>{title}</AlertTitle>
        {message}
      </Alert>
    </Box>
  );
};
