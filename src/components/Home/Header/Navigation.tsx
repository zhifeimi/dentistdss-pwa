import React from 'react';
import { Box, Button } from '@mui/material';
import { Link as RouterLink, useLocation } from 'react-router';
import { NAVIGATION_ITEMS } from './constants';

const MOTION_EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';

export const Navigation: React.FC = () => {
  const { pathname } = useLocation();

  return (
    <Box
      component="nav"
      aria-label="Main"
      sx={{ display: 'flex', alignItems: 'center', gap: 0.5, flexWrap: 'nowrap' }}
    >
      {NAVIGATION_ITEMS.map((item) => {
        // Keep a section active on nested routes such as /learn/<guide> or /for-clinics/<feature>.
        const current = item.path === pathname;
        const active = current || pathname.startsWith(`${item.path}/`);
        return (
          <Button
            key={item.path}
            component={RouterLink}
            to={item.path}
            aria-current={current ? 'page' : active ? 'true' : undefined}
            sx={{
              color: active ? 'primary.main' : 'text.secondary',
              fontSize: '0.9375rem',
              fontWeight: active ? 650 : 520,
              px: 1.5,
              minHeight: 38,
              borderRadius: 2,
              whiteSpace: 'nowrap',
              transition: `color 180ms ${MOTION_EASE}, background-color 180ms ${MOTION_EASE}`,
              '&:hover': {
                color: 'text.primary',
                bgcolor: 'action.hover',
              },
            }}
          >
            {item.label}
          </Button>
        );
      })}
    </Box>
  );
};
