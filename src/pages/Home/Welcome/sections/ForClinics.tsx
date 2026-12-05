import React from 'react';
import { Box, Button, Container, Link, Typography, useTheme } from '@mui/material';
import { Link as RouterLink } from 'react-router';
import ClinicSchedulePreview from './ClinicSchedulePreview';

const CAPABILITIES: { title: string; text: string }[] = [
  {
    title: 'Online booking',
    text:
      'Patients book open times straight into your clinic schedule. You control practitioner hours, public holidays, and blocked slots.',
  },
  {
    title: 'Shared patient records',
    text:
      'Clinical notes, appointment history, and dental images stay organised in one shared patient record across your practice.',
  },
  {
    title: 'AI reception and note summaries',
    text:
      'Dentabot answers routine patient questions around the clock and turns clinical notes into clear plain-English summaries.',
  },
  {
    title: 'Role-based staff approvals',
    text:
      'Clinic administrators approve new staff accounts and set separate permissions for dentists and receptionists.',
  },
];

const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';

/**
 * ForClinics: deep harbour-pine executive chapter with a full-width editorial
 * header above the wide ClinicSchedulePreview and 4-column capability ledger.
 */
const ForClinics: React.FC = () => {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';

  const bg = `var(--dss-executive-bg, ${isDark ? '#0C2521' : '#082D28'})`;
  const ink = 'var(--dss-executive-ink, #F1F7F5)';
  const muted = 'var(--dss-executive-muted, #AECAC2)';
  const rule = 'var(--dss-executive-rule, rgba(241, 247, 245, 0.16))';

  return (
    <Box
      component="section"
      id="for-clinics"
      aria-labelledby="for-clinics-heading"
      sx={{
        bgcolor: bg,
        color: ink,
        py: { xs: 9, md: 13 },
        scrollMarginTop: 68,
      }}
    >
      <Container maxWidth="lg">
        {/* Full-width editorial header */}
        <Box sx={{ maxWidth: 740, mb: { xs: 5, md: 6 } }}>
          <Typography
            id="for-clinics-heading"
            variant="h2"
            sx={{ color: ink, maxWidth: '22ch' }}
          >
            Built for calm, organised dental practices
          </Typography>
          <Typography
            sx={{
              mt: 2.5,
              fontSize: '1rem',
              lineHeight: 1.65,
              color: muted,
              maxWidth: '58ch',
            }}
          >
            Manage online bookings, practitioner schedules, patient records, and an AI receptionist
            from one shared workspace. Patients book open times themselves and your team sees every
            update straight away.
          </Typography>
        </Box>

        {/* Wide product showcase */}
        <Box sx={{ mb: { xs: 6, md: 7 } }}>
          <ClinicSchedulePreview />
        </Box>

        {/* 4-column hairline capability ledger */}
        <Box
          component="dl"
          sx={{
            m: 0,
            mb: { xs: 5, md: 6 },
            display: 'grid',
            gridTemplateColumns: {
              xs: '1fr',
              sm: 'repeat(2, minmax(0, 1fr))',
              md: 'repeat(4, minmax(0, 1fr))',
            },
            gap: { xs: 3.5, md: 4 },
          }}
        >
          {CAPABILITIES.map(({ title, text }) => (
            <Box
              key={title}
              sx={{
                borderTop: `1px solid ${rule}`,
                pt: 2.5,
                minWidth: 0,
              }}
            >
              <Typography
                component="dt"
                sx={{
                  fontSize: '1rem',
                  fontWeight: 700,
                  color: ink,
                  lineHeight: 1.4,
                }}
              >
                {title}
              </Typography>
              <Typography
                component="dd"
                sx={{
                  m: 0,
                  mt: 1,
                  fontSize: '1rem',
                  lineHeight: 1.6,
                  color: muted,
                }}
              >
                {text}
              </Typography>
            </Box>
          ))}
        </Box>

        {/* Clean action row */}
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 3,
            flexWrap: 'wrap',
          }}
        >
          <Button
            component={RouterLink}
            to="/signup/clinic-admin"
            variant="contained"
            size="large"
            sx={{
              bgcolor: ink,
              color: '#082D28',
              transition: `background-color 180ms ${EASE}`,
              '&:hover': {
                bgcolor: '#FFFFFF',
              },
            }}
          >
            Register your clinic
          </Button>
          <Link
            component={RouterLink}
            to="/for-clinics"
            underline="hover"
            sx={{
              color: ink,
              fontSize: '1rem',
              fontWeight: 600,
            }}
          >
            Explore practice software
          </Link>
        </Box>
      </Container>
    </Box>
  );
};

export default ForClinics;
