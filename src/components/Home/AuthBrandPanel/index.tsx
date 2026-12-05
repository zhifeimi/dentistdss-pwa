import React from 'react';
import { Box, Typography } from '@mui/material';
import { CheckRounded } from '@mui/icons-material';
import { BrandMark } from '../../shared/BrandMark';

const POINTS = [
  'Compare Australian clinics and book open times online',
  'Ask Dentabot about dental symptoms at any hour',
  'Keep treatment notes and visit history in one private place',
];

/**
 * AuthBrandPanel: deep harbour-pine side panel on login and patient sign-up
 * screens (hidden below md). Mirrors the executive band on /for-clinics.
 */
const AuthBrandPanel: React.FC = () => (
  <Box
    sx={{
      height: '100%',
      p: { md: 5, lg: 6 },
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      gap: 6,
      bgcolor: 'var(--dss-executive-bg, #082D28)',
      color: 'var(--dss-executive-ink, #F1F7F5)',
      borderLeft: '1px solid var(--dss-executive-rule, rgba(241, 247, 245, 0.16))',
    }}
  >
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
      <BrandMark size={30} tone="inverse" />
      <Typography
        component="span"
        sx={{
          fontWeight: 750,
          fontSize: '1.125rem',
          letterSpacing: '-0.02em',
          color: 'var(--dss-executive-ink, #F1F7F5)',
        }}
      >
        DentistDSS
      </Typography>
    </Box>

    <Box>
      <Typography
        component="p"
        sx={{
          fontFamily: 'var(--dss-font-display, "Plus Jakarta Sans", system-ui, sans-serif)',
          fontSize: 'clamp(1.75rem, 1.35rem + 1.1vw, 2.25rem)',
          fontWeight: 650,
          lineHeight: 1.14,
          letterSpacing: '-0.022em',
          color: 'var(--dss-executive-ink, #F1F7F5)',
          maxWidth: '16ch',
          m: 0,
        }}
      >
        Thoughtful dental care, without the phone queue.
      </Typography>

      <Box
        component="ul"
        sx={{
          listStyle: 'none',
          p: 0,
          m: 0,
          mt: 4,
          borderTop: '1px solid var(--dss-executive-rule, rgba(241, 247, 245, 0.16))',
        }}
      >
        {POINTS.map((point) => (
          <Box
            component="li"
            key={point}
            sx={{
              display: 'flex',
              gap: 1.5,
              alignItems: 'flex-start',
              py: 1.75,
              borderBottom: '1px solid var(--dss-executive-rule, rgba(241, 247, 245, 0.16))',
            }}
          >
            <CheckRounded sx={{ fontSize: 18, mt: '4px', flexShrink: 0, color: '#6ED0BA' }} />
            <Typography sx={{ fontSize: '1rem', lineHeight: 1.55, color: 'var(--dss-executive-muted, #AECAC2)' }}>
              {point}
            </Typography>
          </Box>
        ))}
      </Box>
    </Box>

    <Typography variant="body2" sx={{ color: 'var(--dss-executive-muted, #AECAC2)' }}>
      One sign-in for patients, dentists, receptionists, and clinic admins.
    </Typography>
  </Box>
);

export default AuthBrandPanel;
