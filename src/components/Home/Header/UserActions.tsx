import React from 'react';
import { Box, Button, IconButton, Tooltip } from '@mui/material';
import { MailOutlined as MailIcon } from '@mui/icons-material';
import { Link as RouterLink } from 'react-router';

interface UserActionsProps {
  isAuthenticated: boolean;
}

export const UserActions: React.FC<UserActionsProps> = ({ isAuthenticated }) => {
  if (isAuthenticated) {
    return (
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexShrink: 0 }}>
        <Tooltip title="Messages">
          <IconButton
            aria-label="Messages"
            component={RouterLink}
            to="/messages"
            sx={{ color: 'text.secondary', '&:hover': { color: 'text.primary' } }}
          >
            <MailIcon fontSize="small" />
          </IconButton>
        </Tooltip>
        <Button component={RouterLink} to="/dashboard" variant="contained">
          Dashboard
        </Button>
      </Box>
    );
  }

  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexShrink: 0 }}>
      <Button
        component={RouterLink}
        to="/login"
        sx={{
          color: 'text.primary',
          fontWeight: 600,
          px: 1.5,
          '&:hover': { bgcolor: 'action.hover' },
        }}
      >
        Log in
      </Button>
      <Button component={RouterLink} to="/signup" variant="contained">
        Sign up
      </Button>
    </Box>
  );
};
