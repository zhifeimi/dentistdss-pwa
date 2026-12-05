import React from 'react';
import { alpha, AppBar, Box, IconButton, Toolbar, useMediaQuery, useTheme } from '@mui/material';
import { Menu as MenuIcon } from '@mui/icons-material';
import { Link as RouterLink, useLocation } from 'react-router';
import { useAuth } from '../../../context/auth';
import { Wordmark } from '../../shared/BrandMark';
import ThemeToggleButton from '../../shared/ThemeToggleButton';
import { Navigation } from './Navigation';
import { UserActions } from './UserActions';
import { MobileMenu } from './MobileMenu';
import { useHeaderState } from './useHeaderState';
import type { HeaderProps } from './types';

const MOTION_EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';

/**
 * Public site header. Borderless and transparent at y = 0 on the homepage so
 * the hero bleeds seamlessly to the top edge; shifts to a frosted porcelain
 * bar with a 1px hairline border once scrolled.
 */
const Header: React.FC<HeaderProps> = ({ darkMode, toggleDarkMode }) => {
  const theme = useTheme();
  const { pathname } = useLocation();
  const { isAuthenticated } = useAuth();
  const isCompact = useMediaQuery(theme.breakpoints.down('md'));
  const { scrolled, mobileMenuAnchorEl, handleMobileMenuOpen, handleMobileMenuClose } =
    useHeaderState();
  const isHomePage = pathname === '/';

  const surfaceColor = scrolled
    ? alpha(theme.palette.background.paper, 0.92)
    : isHomePage
      ? 'transparent'
      : theme.palette.background.default;

  return (
    <AppBar
      position="fixed"
      sx={{
        bgcolor: surfaceColor,
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        WebkitBackdropFilter: scrolled ? 'blur(12px)' : 'none',
        borderBottomColor: scrolled ? 'divider' : 'transparent',
        transition: `background-color 200ms ${MOTION_EASE}, border-color 200ms ${MOTION_EASE}`,
        zIndex: theme.zIndex.drawer + 1,
      }}
    >
      <Toolbar
        disableGutters
        sx={{
          minHeight: { xs: 60, md: 68 },
          width: '100%',
          maxWidth: 1200,
          mx: 'auto',
          px: { xs: 2, sm: 3 },
          gap: 1,
          flexWrap: 'nowrap',
        }}
      >
        <Box
          component={RouterLink}
          to="/"
          aria-label="DentistDSS home"
          sx={{
            display: 'inline-flex',
            alignItems: 'center',
            textDecoration: 'none',
            borderRadius: 1.5,
            mr: { md: 3.5 },
            flexShrink: 0,
          }}
        >
          <Wordmark size={isCompact ? 30 : 34} />
        </Box>

        {!isCompact && <Navigation />}

        <Box sx={{ flexGrow: 1 }} />

        <ThemeToggleButton darkMode={darkMode} onToggle={toggleDarkMode} />

        {isCompact ? (
          <IconButton
            aria-label="Open menu"
            onClick={handleMobileMenuOpen}
            sx={{ color: 'text.primary' }}
          >
            <MenuIcon />
          </IconButton>
        ) : (
          <UserActions isAuthenticated={isAuthenticated} />
        )}

        <MobileMenu
          anchorEl={mobileMenuAnchorEl}
          isOpen={Boolean(mobileMenuAnchorEl)}
          onClose={handleMobileMenuClose}
          isAuthenticated={isAuthenticated}
        />
      </Toolbar>
    </AppBar>
  );
};

export default Header;
