import React from 'react';
import { Box, Breadcrumbs, Button, Link, Typography } from '@mui/material';
import { Link as RouterLink } from 'react-router';
import { CLINIC_FEATURES, featurePath, FOR_CLINICS_PATH } from '../../content/forClinics';

interface Crumb {
  name: string;
  to?: string;
}

const EASE_OUT = 'cubic-bezier(0.22, 1, 0.36, 1)';

/** Visible breadcrumbs; the matching BreadcrumbList JSON-LD lives in the SEO registry. */
export const PageBreadcrumbs: React.FC<{ items: Crumb[]; tone?: 'default' | 'inverse' }> = ({
  items,
  tone = 'default',
}) => {
  const inverse = tone === 'inverse';
  return (
    <Breadcrumbs
      aria-label="Breadcrumb"
      sx={{
        mb: 3,
        fontSize: '0.875rem',
        color: inverse ? 'var(--dss-executive-muted, #AECAC2)' : 'text.secondary',
        '& .MuiBreadcrumbs-separator': {
          color: inverse ? 'rgba(241, 247, 245, 0.4)' : 'text.secondary',
        },
      }}
    >
      {items.map(({ name, to }) =>
        to ? (
          <Link
            key={name}
            component={RouterLink}
            to={to}
            underline="hover"
            sx={{
              fontSize: '0.875rem',
              fontWeight: 500,
              color: inverse ? 'var(--dss-executive-muted, #AECAC2)' : 'text.secondary',
              transition: `color 160ms ${EASE_OUT}`,
              '&:hover': {
                color: inverse ? 'var(--dss-executive-ink, #F1F7F5)' : 'text.primary',
              },
            }}
          >
            {name}
          </Link>
        ) : (
          <Typography
            key={name}
            aria-current="page"
            sx={{
              fontSize: '0.875rem',
              fontWeight: 600,
              color: inverse ? 'var(--dss-executive-ink, #F1F7F5)' : 'text.primary',
            }}
          >
            {name}
          </Typography>
        ),
      )}
    </Breadcrumbs>
  );
};

/** Register / join calls to action, shared by every clinic page. */
export const ClinicSignupActions: React.FC<{ tone?: 'default' | 'inverse' }> = ({ tone = 'default' }) => {
  const inverse = tone === 'inverse';
  return (
    <Box sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap', alignItems: 'center' }}>
      <Button
        component={RouterLink}
        to="/signup/clinic-admin"
        variant="contained"
        size="large"
        sx={
          inverse
            ? {
                bgcolor: 'var(--dss-executive-ink, #F1F7F5)',
                color: 'var(--dss-executive-bg, #082D28)',
                transition: `background-color 180ms ${EASE_OUT}, transform 180ms ${EASE_OUT}`,
                '&:hover': {
                  bgcolor: '#FFFFFF',
                },
              }
            : {
                transition: `background-color 180ms ${EASE_OUT}, transform 180ms ${EASE_OUT}`,
              }
        }
      >
        Register your clinic
      </Button>
      <Button
        component={RouterLink}
        to="/signup/clinic-staff"
        variant="outlined"
        size="large"
        sx={
          inverse
            ? {
                color: 'var(--dss-executive-ink, #F1F7F5)',
                borderColor: 'rgba(241, 247, 245, 0.34)',
                transition: `background-color 180ms ${EASE_OUT}, border-color 180ms ${EASE_OUT}`,
                '&:hover': {
                  borderColor: 'var(--dss-executive-ink, #F1F7F5)',
                  bgcolor: 'rgba(241, 247, 245, 0.08)',
                },
              }
            : {
                transition: `background-color 180ms ${EASE_OUT}, border-color 180ms ${EASE_OUT}`,
              }
        }
      >
        Join your clinic's team
      </Button>
    </Box>
  );
};

/** Links between the feature pages, excluding the current one. */
export const OtherFeatures: React.FC<{ current?: string }> = ({ current }) => (
  <Box component="nav" aria-label="DentistDSS for clinics">
    <Box component="ul" sx={{ listStyle: 'none', p: 0, m: 0 }}>
      {CLINIC_FEATURES.filter(({ slug }) => slug !== current).map((feature) => (
        <Box
          component="li"
          key={feature.slug}
          sx={{
            py: 2,
            borderTop: 1,
            borderColor: 'divider',
          }}
        >
          <Link
            component={RouterLink}
            to={featurePath(feature)}
            sx={{
              display: 'inline-block',
              fontSize: '1rem',
              fontWeight: 650,
              color: 'text.primary',
              transition: `color 160ms ${EASE_OUT}`,
              '&:hover': { color: 'primary.main' },
            }}
          >
            {feature.name}
          </Link>
          <Typography variant="body2" sx={{ mt: 0.5, color: 'text.secondary' }}>
            {feature.summary}
          </Typography>
        </Box>
      ))}
      {current && (
        <Box
          component="li"
          sx={{
            pt: 2,
            borderTop: 1,
            borderColor: 'divider',
          }}
        >
          <Link
            component={RouterLink}
            to={FOR_CLINICS_PATH}
            sx={{
              fontSize: '0.875rem',
              fontWeight: 650,
              color: 'primary.main',
              transition: `color 160ms ${EASE_OUT}`,
            }}
          >
            All features for clinics →
          </Link>
        </Box>
      )}
    </Box>
  </Box>
);
