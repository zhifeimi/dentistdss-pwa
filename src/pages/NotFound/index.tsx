import React from 'react';
import { Box, Button, Container, Link, Typography } from '@mui/material';
import { Link as RouterLink, useLocation } from 'react-router';
import { useAuth } from '../../context/auth';
import { Seo } from '../../seo/Seo';
import { NOT_FOUND_PAGE } from '../../seo/pages';

/**
 * NotFound: unknown public paths. Marked noindex, and Vercel serves these
 * paths with HTTP 404, so mistyped or stale URLs never index as the home page.
 */
const NotFound: React.FC = () => {
  const { pathname } = useLocation();
  const { isAuthenticated } = useAuth();

  return (
    <Container
      component="main"
      maxWidth="md"
      sx={{ py: { xs: 6, md: 10 }, px: { xs: 2, sm: 3, md: 4 } }}
    >
      <Seo {...NOT_FOUND_PAGE} path={pathname} />
      <Typography variant="h2" component="h1">
        We can't find that page
      </Typography>
      <Typography
        sx={{
          mt: 2,
          fontSize: '1rem',
          lineHeight: 1.65,
          color: 'text.secondary',
          maxWidth: '52ch',
        }}
      >
        The link may be out of date, or the address may have a typo. Here are a few places to
        continue.
      </Typography>
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          gap: { xs: 2, sm: 3 },
          mt: 4,
          flexWrap: 'wrap',
        }}
      >
        <Button component={RouterLink} to="/find-a-clinic" variant="contained" size="large">
          Find a clinic
        </Button>
        <Link component={RouterLink} to="/learn" sx={{ fontSize: '0.9375rem' }}>
          Read oral health guides
        </Link>
        <Link
          component={RouterLink}
          to={isAuthenticated ? '/dashboard' : '/'}
          sx={{ fontSize: '0.9375rem' }}
        >
          {isAuthenticated ? 'Go to your dashboard' : 'Go to the home page'}
        </Link>
      </Box>
    </Container>
  );
};

export default NotFound;
