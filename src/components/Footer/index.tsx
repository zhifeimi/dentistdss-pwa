import React from 'react';
import { Box, Container, Grid, Link, Typography } from '@mui/material';
import { Link as RouterLink } from 'react-router';
import config from '../../config';
import { Wordmark } from '../shared/BrandMark';

const GROUPS: { title: string; links: { label: string; to: string }[] }[] = [
  {
    title: 'Patients',
    links: [
      { label: 'Find a clinic', to: '/find-a-clinic' },
      { label: 'Dentists by area', to: '/dentists' },
      { label: 'Learn', to: '/learn' },
      { label: 'Quiz', to: '/quiz' },
      { label: 'Reading list', to: '/book' },
    ],
  },
  {
    title: 'Guides',
    links: [
      { label: 'Gum disease', to: '/learn/gum-disease' },
      { label: 'Tooth cavities', to: '/learn/cavities' },
      { label: 'Wisdom teeth', to: '/learn/wisdom-teeth' },
      { label: 'Sensitive teeth', to: '/learn/tooth-sensitivity' },
    ],
  },
  {
    title: 'Clinics',
    links: [
      { label: 'DentistDSS for clinics', to: '/for-clinics' },
      { label: 'Online booking', to: '/for-clinics/online-booking' },
      { label: 'AI receptionist', to: '/for-clinics/ai-receptionist' },
      { label: 'Register your clinic', to: '/signup/clinic-admin' },
      { label: "Join your clinic's team", to: '/signup/clinic-staff' },
      { label: 'Log in', to: '/login' },
    ],
  },
];

// No global scroll restoration: footer links start the next page at the top.
const scrollToTop = () => window.scrollTo(0, 0);

const linkSx = {
  color: 'text.secondary',
  fontWeight: 500,
  transition: 'color 180ms cubic-bezier(0.22, 1, 0.36, 1)',
  '&:hover': { color: 'text.primary' },
} as const;

const Footer: React.FC = () => {
  return (
    <Box
      component="footer"
      sx={{
        bgcolor: 'background.paper',
        borderTop: 1,
        borderColor: 'divider',
        mt: 'auto',
      }}
    >
      <Container maxWidth="lg" sx={{ py: { xs: 7, md: 9 } }}>
        <Grid container spacing={{ xs: 4, md: 6 }}>
          <Grid size={{ xs: 12, md: 4 }}>
            <Wordmark size={30} />
            <Typography
              variant="body2"
              sx={{
                mt: 2.25,
                color: 'text.secondary',
                maxWidth: '38ch',
                lineHeight: 1.65,
              }}
            >
              Calm online booking, trusted oral health guides, and modern front-desk software for
              Australian dental care.
            </Typography>
          </Grid>

          {GROUPS.map(({ title, links }) => (
            <Grid key={title} size={{ xs: 6, sm: 4, md: 2 }} component="nav" aria-label={title}>
              <Typography
                variant="subtitle2"
                component="h2"
                sx={{ mb: 1.75, color: 'text.primary', fontWeight: 650 }}
              >
                {title}
              </Typography>
              <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0, display: 'grid', gap: 1.125 }}>
                {links.map(({ label, to }) => (
                  <li key={to}>
                    <Link
                      component={RouterLink}
                      to={to}
                      onClick={scrollToTop}
                      variant="body2"
                      sx={linkSx}
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </Box>
            </Grid>
          ))}

          <Grid size={{ xs: 12, sm: 4, md: 2 }}>
            <Typography
              variant="subtitle2"
              component="h2"
              sx={{ mb: 1.75, color: 'text.primary', fontWeight: 650 }}
            >
              Contact
            </Typography>
            <Box sx={{ display: 'grid', gap: 1.125, justifyItems: 'start' }}>
              <Link href="mailto:dentistdss@gmail.com" variant="body2" sx={linkSx}>
                dentistdss@gmail.com
              </Link>
              <Link
                component={RouterLink}
                to="/privacy"
                onClick={scrollToTop}
                variant="body2"
                sx={linkSx}
              >
                Privacy Policy
              </Link>
              <Link
                component={RouterLink}
                to="/terms"
                onClick={scrollToTop}
                variant="body2"
                sx={linkSx}
              >
                Terms &amp; Conditions
              </Link>
            </Box>
          </Grid>
        </Grid>

        <Box
          sx={{
            mt: { xs: 6, md: 8 },
            pt: 3,
            borderTop: 1,
            borderColor: 'divider',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 1.5,
          }}
        >
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            © {new Date().getFullYear()} {config.app.name} by{' '}
            <Link href="https://zhifei.org" color="inherit" sx={{ fontWeight: 600 }}>
              Zhifei.org
            </Link>
            . All rights reserved.
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            Dental directory and practice software, services limited in Australia
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;
