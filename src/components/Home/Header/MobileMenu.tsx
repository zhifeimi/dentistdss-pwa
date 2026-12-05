import React from 'react';
import { Divider, Menu, MenuItem } from '@mui/material';
import { Link as RouterLink, useLocation } from 'react-router';
import { NAVIGATION_ITEMS } from './constants';

interface MobileMenuProps {
  anchorEl: HTMLElement | null;
  isOpen: boolean;
  onClose: () => void;
  isAuthenticated: boolean;
}

export const MobileMenu: React.FC<MobileMenuProps> = ({
  anchorEl,
  isOpen,
  onClose,
  isAuthenticated,
}) => {
  const { pathname } = useLocation();
  const accountItems = isAuthenticated
    ? [{ label: 'Dashboard', path: '/dashboard' }]
    : [
      { label: 'Log in', path: '/login' },
      { label: 'Sign up', path: '/signup' },
    ];

  return (
    <Menu
      anchorEl={anchorEl}
      open={isOpen}
      onClose={onClose}
      anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      transformOrigin={{ vertical: 'top', horizontal: 'right' }}
      slotProps={{ paper: { sx: { mt: 1, width: 232 } } }}
    >
      {NAVIGATION_ITEMS.map((item) => {
        const active = item.path === pathname || pathname.startsWith(`${item.path}/`);
        return (
          <MenuItem
            key={item.path}
            component={RouterLink}
            to={item.path}
            selected={active}
            onClick={onClose}
            sx={{ fontWeight: active ? 650 : 500 }}
          >
            {item.label}
          </MenuItem>
        );
      })}
      <Divider sx={{ my: 0.75 }} />
      {accountItems.map((item) => (
        <MenuItem
          key={item.path}
          component={RouterLink}
          to={item.path}
          onClick={onClose}
          sx={{ fontWeight: item.path === '/signup' || item.path === '/dashboard' ? 650 : 500 }}
        >
          {item.label}
        </MenuItem>
      ))}
    </Menu>
  );
};
