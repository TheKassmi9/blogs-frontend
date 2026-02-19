/**
 * Empty State Component
 * Reusable empty state component
 */

import { Box, Typography, Button } from '@mui/material';
import { Inbox } from '@mui/icons-material';

interface EmptyStateProps {
  icon?: React.ReactNode;
  title: string;
  description?: string;
  action?: {
    label: string;
    onClick: () => void;
  };
}

export const EmptyState = ({
  icon = <Inbox sx={{ fontSize: 64, color: 'text.secondary' }} />,
  title,
  description,
  action,
}: EmptyStateProps) => {
  return (
    <Box
      display="flex"
      flexDirection="column"
      alignItems="center"
      justifyContent="center"
      minHeight="300px"
      py={6}
      px={3}
      textAlign="center"
    >
      {icon}
      <Typography variant="h5" mt={2} mb={1}>
        {title}
      </Typography>
      {description && (
        <Typography variant="body2" color="text.secondary" mb={3}>
          {description}
        </Typography>
      )}
      {action && (
        <Button variant="contained" onClick={action.onClick}>
          {action.label}
        </Button>
      )}
    </Box>
  );
};
