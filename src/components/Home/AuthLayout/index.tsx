import React from 'react';
import { Box, Container, Typography } from '@mui/material';
import AuthBrandPanel from '../AuthBrandPanel';

interface AuthLayoutProps {
  title: string;
  subtitle?: React.ReactNode;
  /** Long forms drop the brand panel and use the full card width. */
  wide?: boolean;
  children: React.ReactNode;
}

/**
 * AuthLayout: the shared frame for login, sign-up, and pending-approval
 * pages. Calm porcelain form column paired with the harbour-pine brand panel
 * from md up.
 */
const AuthLayout: React.FC<AuthLayoutProps> = ({ title, subtitle, wide = false, children }) => (
  <Container component="main" maxWidth="lg" sx={{ px: { xs: 2, sm: 3 }, py: { xs: 4, sm: 6, md: 8 } }}>
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: { xs: '1fr', md: wide ? '1fr' : '1.05fr 0.95fr' },
        maxWidth: wide ? 780 : 1020,
        mx: 'auto',
        bgcolor: 'background.paper',
        border: 1,
        borderColor: 'divider',
        borderRadius: 2,
        overflow: 'hidden',
      }}
    >
      <Box sx={{ p: { xs: 3, sm: 5, md: 6 } }}>
        <Typography
          variant="h2"
          component="h1"
          sx={{
            fontSize: 'clamp(1.75rem, 1.35rem + 1.2vw, 2.25rem)',
            lineHeight: 1.12,
          }}
        >
          {title}
        </Typography>
        {subtitle && (
          <Typography sx={{ mt: 1.25, fontSize: '1rem', lineHeight: 1.6, color: 'text.secondary', maxWidth: '52ch' }}>
            {subtitle}
          </Typography>
        )}
        <Box sx={{ mt: 3.5 }}>{children}</Box>
      </Box>
      {!wide && (
        <Box sx={{ display: { xs: 'none', md: 'block' } }}>
          <AuthBrandPanel />
        </Box>
      )}
    </Box>
  </Container>
);

export default AuthLayout;
