import React from 'react';
import { Box, Container, Typography } from '@mui/material';
import { alpha } from '@mui/material/styles';
import { Link as RouterLink } from 'react-router';
import { CLINIC_FEATURES, featurePath, FOR_CLINICS_HUB } from '../../content/forClinics';
import ClinicSchedulePreview from '../Home/Welcome/sections/ClinicSchedulePreview';
import { ClinicSignupActions, PageBreadcrumbs } from './shared';

const EASE_OUT = 'cubic-bezier(0.22, 1, 0.36, 1)';

/**
 * ForClinics: the practice-facing landing page (/for-clinics). Opens with a
 * full-width deep harbour-pine architectural band over the live schedule
 * preview, followed by a hairline capability index, onboarding sequence, and
 * closing band. Copy lives in src/content/forClinics.ts.
 */
const ForClinics: React.FC = () => (
  <Box component="main">
    <Box
      component="section"
      sx={{
        bgcolor: 'var(--dss-executive-bg, #082D28)',
        color: 'var(--dss-executive-ink, #F1F7F5)',
        pt: { xs: 4, md: 6 },
        pb: { xs: 6, md: 9 },
        borderBottom: '1px solid var(--dss-executive-rule, rgba(241, 247, 245, 0.16))',
      }}
    >
      <Container maxWidth="lg" sx={{ px: { xs: 2, sm: 3, md: 4 } }}>
        <PageBreadcrumbs tone="inverse" items={[{ name: 'Home', to: '/' }, { name: 'For clinics' }]} />

        <Box sx={{ maxWidth: 820 }}>
          <Typography
            variant="h1"
            component="h1"
            sx={{
              color: 'var(--dss-executive-ink, #F1F7F5)',
              maxWidth: '16ch',
            }}
          >
            {FOR_CLINICS_HUB.heading}
          </Typography>
          <Typography
            sx={{
              mt: 2.5,
              fontSize: '1.0625rem',
              lineHeight: 1.6,
              color: 'var(--dss-executive-muted, #AECAC2)',
              maxWidth: '52ch',
            }}
          >
            {FOR_CLINICS_HUB.intro}
          </Typography>
          <Box sx={{ mt: 3.5 }}>
            <ClinicSignupActions tone="inverse" />
          </Box>
        </Box>

        <Box sx={{ mt: { xs: 5, md: 6 } }}>
          <ClinicSchedulePreview />
        </Box>
      </Container>
    </Box>

    <Box
      component="section"
      aria-labelledby="features-heading"
      sx={{
        bgcolor: 'background.paper',
        borderBottom: 1,
        borderColor: 'divider',
        py: { xs: 7, md: 10 },
      }}
    >
      <Container maxWidth="lg" sx={{ px: { xs: 2, sm: 3, md: 4 } }}>
        <Typography id="features-heading" variant="h2" component="h2">
          What your clinic gets
        </Typography>

        <Box
          sx={{
            mt: { xs: 4, md: 5 },
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: 'repeat(4, 1fr)' },
            gap: '1px',
            bgcolor: 'divider',
            borderTop: 1,
            borderBottom: 1,
            borderColor: 'divider',
          }}
        >
          {CLINIC_FEATURES.map((feature) => (
            <Box
              key={feature.slug}
              component={RouterLink}
              to={featurePath(feature)}
              sx={(theme) => ({
                display: 'flex',
                flexDirection: 'column',
                bgcolor: 'background.paper',
                color: 'text.primary',
                textDecoration: 'none',
                p: { xs: 3, md: 3.5 },
                transition: `background-color 180ms ${EASE_OUT}`,
                '&:hover': {
                  bgcolor: alpha(theme.palette.primary.main, theme.palette.mode === 'light' ? 0.035 : 0.08),
                },
                '&:focus-visible': {
                  outline: `2px solid ${theme.palette.primary.main}`,
                  outlineOffset: -2,
                },
              })}
            >
              <Typography component="h3" sx={{ fontSize: '1rem', fontWeight: 700, lineHeight: 1.4 }}>
                {feature.name}
              </Typography>
              <Typography sx={{ mt: 1.25, fontSize: '1rem', color: 'text.secondary', lineHeight: 1.6 }}>
                {feature.summary}
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  mt: 'auto',
                  pt: 3,
                  color: 'primary.main',
                  fontWeight: 650,
                }}
              >
                Learn more →
              </Typography>
            </Box>
          ))}
        </Box>
      </Container>
    </Box>

    <Container
      maxWidth="lg"
      component="section"
      aria-labelledby="start-heading"
      sx={{ py: { xs: 7, md: 10 }, px: { xs: 2, sm: 3, md: 4 } }}
    >
      <Typography id="start-heading" variant="h2" component="h2">
        How clinics get started
      </Typography>
      <Box
        component="ol"
        sx={{
          listStyle: 'none',
          p: 0,
          m: 0,
          mt: { xs: 4, md: 5 },
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: 'repeat(4, 1fr)' },
          gap: { xs: 4, md: 5 },
        }}
      >
        {FOR_CLINICS_HUB.steps.map(({ title, text }, index) => (
          <Box
            component="li"
            key={title}
            sx={{
              borderTop: 2,
              borderColor: 'primary.main',
              pt: 2.5,
            }}
          >
            <Typography
              aria-hidden
              variant="body2"
              sx={{
                fontWeight: 700,
                color: 'secondary.main',
                fontVariantNumeric: 'tabular-nums',
                lineHeight: 1,
              }}
            >
              {index + 1}
            </Typography>
            <Typography component="h3" sx={{ mt: 1.5, fontSize: '1rem', fontWeight: 700, lineHeight: 1.4 }}>
              {title}
            </Typography>
            <Typography sx={{ mt: 1, fontSize: '1rem', color: 'text.secondary', lineHeight: 1.6 }}>
              {text}
            </Typography>
          </Box>
        ))}
      </Box>
    </Container>

    <Box
      component="section"
      aria-labelledby="browser-ready-heading"
      sx={{
        bgcolor: 'var(--dss-surface-subtle, #EFF4F2)',
        borderTop: 1,
        borderColor: 'divider',
        py: { xs: 7, md: 10 },
      }}
    >
      <Container maxWidth="lg" sx={{ px: { xs: 2, sm: 3, md: 4 } }}>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '7fr 5fr' },
            gap: { xs: 4, md: 6 },
            alignItems: 'center',
          }}
        >
          <Box
            component="img"
            src="/images/redesign/practice-desk.png"
            alt="Sunlit Australian dental clinic reception with honed stone counter and eucalyptus-pine timber panelling"
            sx={{
              width: '100%',
              aspectRatio: '16 / 9',
              objectFit: 'cover',
              display: 'block',
              borderRadius: 2,
              border: 1,
              borderColor: 'divider',
            }}
          />
          <Box>
            <Typography id="browser-ready-heading" variant="h2" component="h2">
              Ready in any clinic browser
            </Typography>
            <Typography sx={{ mt: 2, fontSize: '1rem', color: 'text.secondary', lineHeight: 1.65, maxWidth: '48ch' }}>
              {FOR_CLINICS_HUB.browser}
            </Typography>
            <Box sx={{ mt: 3.5 }}>
              <ClinicSignupActions />
            </Box>
          </Box>
        </Box>
      </Container>
    </Box>
  </Box>
);

export default ForClinics;
